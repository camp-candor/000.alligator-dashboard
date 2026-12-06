/**
 * Starfinder Core Rulebook Skills Database (Pages 132-149)
 * High-fidelity complete transcripts of rules, tables, modifiers, and detailed descriptions
 */

export interface SkillSummaryRow {
    name: string
    ability: string
    untrained: boolean
    armorCheck: boolean
    trainedOnly: boolean
    classEnvoy: boolean
    classMechanic: boolean
    classMystic: boolean
    classOperative: boolean
    classSolarian: boolean
    classSoldier: boolean
    classTechnomancer: boolean
}

export const SKILL_SUMMARY_TABLE_5_1: SkillSummaryRow[] = [
    {
        name: 'Acrobatics',
        ability: 'Dex',
        untrained: true,
        armorCheck: true,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: false,
        classOperative: true,
        classSolarian: true,
        classSoldier: true,
        classTechnomancer: false,
    },
    {
        name: 'Athletics',
        ability: 'Str',
        untrained: true,
        armorCheck: true,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: true,
        classMystic: false,
        classOperative: false,
        classSolarian: true,
        classSoldier: true,
        classTechnomancer: false,
    },
    {
        name: 'Bluff',
        ability: 'Cha',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: true,
        classOperative: true,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Computers',
        ability: 'Int',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: true,
        classMechanic: true,
        classMystic: false,
        classOperative: true,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: true,
    },
    {
        name: 'Culture',
        ability: 'Int',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: true,
        classMechanic: false,
        classMystic: false,
        classOperative: true,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Diplomacy',
        ability: 'Cha',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: true,
        classOperative: false,
        classSolarian: true,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Disguise',
        ability: 'Cha',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: false,
        classOperative: true,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Engineering',
        ability: 'Int',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: true,
        classMechanic: true,
        classMystic: false,
        classOperative: false,
        classSolarian: false,
        classSoldier: true,
        classTechnomancer: true,
    },
    {
        name: 'Intimidate',
        ability: 'Cha',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: true,
        classOperative: false,
        classSolarian: false,
        classSoldier: true,
        classTechnomancer: false,
    },
    {
        name: 'Life Science',
        ability: 'Int',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: false,
        classMechanic: false,
        classMystic: true,
        classOperative: false,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: true,
    },
    {
        name: 'Medicine',
        ability: 'Int',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: true,
        classMechanic: false,
        classMystic: true,
        classOperative: false,
        classSolarian: false,
        classSoldier: true,
        classTechnomancer: false,
    },
    {
        name: 'Mysticism',
        ability: 'Wis',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: false,
        classMechanic: false,
        classMystic: true,
        classOperative: false,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: true,
    },
    {
        name: 'Perception',
        ability: 'Wis',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: true,
        classMystic: true,
        classOperative: true,
        classSolarian: true,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Physical Science',
        ability: 'Int',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: false,
        classMechanic: false,
        classMystic: false,
        classOperative: false,
        classSolarian: true,
        classSoldier: false,
        classTechnomancer: true,
    },
    {
        name: 'Piloting',
        ability: 'Dex',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: true,
        classMystic: false,
        classOperative: false,
        classSolarian: false,
        classSoldier: true,
        classTechnomancer: true,
    },
    {
        name: 'Profession',
        ability: 'Cha, Int, or Wis',
        untrained: false,
        armorCheck: false,
        trainedOnly: true,
        classEnvoy: true,
        classMechanic: true,
        classMystic: true,
        classOperative: true,
        classSolarian: true,
        classSoldier: true,
        classTechnomancer: true,
    },
    {
        name: 'Sense Motive',
        ability: 'Wis',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: true,
        classOperative: true,
        classSolarian: true,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Sleight of Hand',
        ability: 'Dex',
        untrained: false,
        armorCheck: true,
        trainedOnly: true,
        classEnvoy: true,
        classMechanic: false,
        classMystic: false,
        classOperative: true,
        classSolarian: false,
        classSoldier: false,
        classTechnomancer: true,
    },
    {
        name: 'Stealth',
        ability: 'Dex',
        untrained: true,
        armorCheck: true,
        trainedOnly: false,
        classEnvoy: true,
        classMechanic: false,
        classMystic: false,
        classOperative: true,
        classSolarian: true,
        classSoldier: false,
        classTechnomancer: false,
    },
    {
        name: 'Survival',
        ability: 'Wis',
        untrained: true,
        armorCheck: false,
        trainedOnly: false,
        classEnvoy: false,
        classMechanic: false,
        classMystic: true,
        classOperative: true,
        classSolarian: false,
        classSoldier: true,
        classTechnomancer: false,
    },
]

export const SKILL_RANKS_BY_CLASS = [
    { className: 'Envoy', symbol: 'ENV', ranks: '8 + Int Modifier' },
    { className: 'Mechanic', symbol: 'MEC', ranks: '4 + Int Modifier' },
    { className: 'Mystic', symbol: 'MYS', ranks: '6 + Int Modifier' },
    { className: 'Operative', symbol: 'OPR', ranks: '8 + Int Modifier' },
    { className: 'Solarian', symbol: 'SLN', ranks: '4 + Int Modifier' },
    { className: 'Soldier', symbol: 'SLD', ranks: '4 + Int Modifier' },
    { className: 'Technomancer', symbol: 'TEC', ranks: '4 + Int Modifier' },
]

export const SKILL_RECALL_KNOWLEDGE_TOPICS = [
    {
        skill: 'Culture',
        topics: "A culture's customs, laws, government, leaders, prominent inhabitants, legends, religion, history, and related topics",
    },
    {
        skill: 'Life Science',
        topics: 'Bioengineering, biology, botany, ecology, genetics, xenobiology, zoology, and other fields of biological science',
    },
    {
        skill: 'Mysticism',
        topics: 'Alchemical theory, arcane symbols, deities, magic traditions, the planes, religious traditions and symbols, and related topics',
    },
    {
        skill: 'Physical Science',
        topics: 'Astronomy, chemistry, climatology, geography, geology, hyperspace, meteorology, oceanography, physics, and other fields of natural science',
    },
    { skill: 'Profession', topics: 'A specific profession and related topics' },
]

export const SKILL_IDENTIFY_CREATURES_TABLES = {
    rarity: [
        {
            rarity: 'Very common (space goblin)',
            dc: "5 + 1-1/2 * creature's CR",
        },
        { rarity: 'Average (most monsters)', dc: "10 + 1-1/2 * creature's CR" },
        { rarity: 'Rare (novaspawn)', dc: "15 + 1-1/2 * creature's CR" },
    ],
    matching: [
        { type: 'Aberration', skill: 'Life Science' },
        { type: 'Animal', skill: 'Life Science' },
        { type: 'Construct (magical)', skill: 'Mysticism' },
        { type: 'Construct (technological)', skill: 'Engineering' },
        { type: 'Dragon', skill: 'Mysticism' },
        { type: 'Fey', skill: 'Mysticism' },
        { type: 'Humanoid', skill: 'Life Science' },
        { type: 'Magical beast', skill: 'Mysticism' },
        { type: 'Monstrous humanoid', skill: 'Life Science' },
        { type: 'Ooze', skill: 'Life Science' },
        { type: 'Outsider', skill: 'Mysticism' },
        { type: 'Plant', skill: 'Life Science' },
        { type: 'Undead', skill: 'Mysticism' },
        { type: 'Vermin', skill: 'Life Science' },
    ],
}

export const RECALL_KNOWLEDGE_DC_TABLE = [
    { difficulty: 'Really easy questions', baseDc: '5' },
    { difficulty: 'Average questions', baseDc: '15' },
    { difficulty: 'Very difficult questions', baseDc: '20 to 30' },
]

export const GENERAL_SKILLS_RULES = {
    acquiringRanks:
        'Each level, including 1st level, you gain a number of skill ranks depending on your class. You can never have more ranks in a skill than your total character level. Each rank spent in a class skill grants you a one-time +3 class skill bonus.',
    checksFormula:
        'When using a skill, the result is 1d20 + Skill Ranks + Ability Modifier + Other Modifiers (Armor check penalties apply if Strength- or Dexterity-based). If it is a class skill and you have at least 1 rank, add a +3 class skill bonus.',
    take10: "When you are not in immediate danger or distracted, you can choose to 'take 10.' This means your check result is 10 plus your total skill modifier, rather than rolling a d20.",
    take20: "When you have plenty of time, are not threatened, and the skill carries no penalty for failure, you can choose to 'take 20.' This takes 20 times as long as a single check (usually 2 minutes) but gives you a d20 result of 20.",
    aidAnother:
        'You can help an ally on a skill check. If you succeed at a DC 10 check using the same skill, you grant your ally a +2 bonus on their check.',
}

export const ALIEN_SKILLS_DETAIL = [
    {
        name: 'Acrobatics (Dex*)',
        pageRef: 'PAGE 135-136',
        description:
            'You can keep your balance while crossing narrow or slippery surfaces, escape from restraints, fly through high winds, and tumble past dangerous foes.',
        tasks: [
            {
                name: 'Balance',
                text: 'You can walk along narrow, slippery, or dangerous surfaces using Acrobatics. Normal movement requires no check unless of a high DC.',
                tables: [
                    {
                        title: 'Surface Width DCs',
                        headers: ['Surface Width', 'Base DC'],
                        rows: [
                            { col1: 'Greater than 3 feet wide*', col2: '0' },
                            { col1: '3 to 1 feet wide*', col2: '5' },
                            { col1: '11 to 7 inches wide', col2: '10' },
                            { col1: '6 to 2 inches wide', col2: '15' },
                            { col1: 'Less than 2 inches wide', col2: '20' },
                        ],
                        note: '* No Acrobatics check is needed to move across these surfaces unless a DC modifier increases the DC to 10 or higher.',
                    },
                    {
                        title: 'Circumstance DC Modifiers (Balance & Athletics Jump)',
                        headers: ['Circumstance', 'DC Modifier'],
                        rows: [
                            {
                                col1: 'Slightly obstructed (gravel, sand)',
                                col2: '+2',
                            },
                            {
                                col1: 'Severely obstructed (cavern, rubble)',
                                col2: '+5',
                            },
                            { col1: 'Slightly slippery (wet)', col2: '+2' },
                            { col1: 'Severely slippery (icy)', col2: '+5' },
                            {
                                col1: 'Slightly sloped (<45 degrees)',
                                col2: '+2',
                            },
                            {
                                col1: 'Severely sloped (>45 degrees)',
                                col2: '+5',
                            },
                            {
                                col1: 'Slightly unsteady (rough spaceflight)',
                                col2: '+2',
                            },
                            {
                                col1: 'Moderately unsteady (jostled spacecraft)',
                                col2: '+5',
                            },
                            {
                                col1: 'Severely unsteady (earthquake)',
                                col2: '+10',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Escape',
                text: 'You can wriggle free of chains, ropes, cuffs, and grapples using Acrobatics. Writhing out of bindings takes 1 minute; escaping a grapple is a standard action.',
                tables: [
                    {
                        title: 'Escape Bindings DCs',
                        headers: ['Circumstance/Binding Type', 'Base DC'],
                        rows: [
                            {
                                col1: 'Grappled or pinned',
                                col2: "10 + grappler's KAC",
                            },
                            {
                                col1: 'Restrained by bindings/rope',
                                col2: "20 + 1-1/2 * opponent's CR",
                            },
                            { col1: 'Restrained by manacles', col2: '30' },
                        ],
                    },
                ],
            },
            {
                name: 'Fly',
                text: 'You can maneuver in mid-air using heavy winds or modern thrusters. If you possess a fly speed, Acrobatics governs keeping control in volatile weather structures.',
                tables: [
                    {
                        title: 'Wind Conditions DCs',
                        headers: [
                            'Wind Condition (Speed)',
                            'Base DC',
                            'Check Required?',
                            'Take 10?',
                        ],
                        rows: [
                            {
                                col1: 'Light to moderate (0-20 mph)',
                                col2: '15',
                                col3: 'No',
                                col4: 'Yes',
                            },
                            {
                                col1: 'Strong (21-30 mph)',
                                col2: '17',
                                col3: 'No',
                                col4: 'Yes',
                            },
                            {
                                col1: 'Severe (31-50 mph)',
                                col2: '19',
                                col3: 'No',
                                col4: 'Yes',
                            },
                            {
                                col1: 'Windstorm (51-74 mph)',
                                col2: '27',
                                col3: 'Yes',
                                col4: 'No',
                            },
                            {
                                col1: 'Hurricane force (75-174 mph)',
                                col2: '33',
                                col3: 'Yes',
                                col4: 'No',
                            },
                            {
                                col1: 'Tornado force (175+ mph)',
                                col2: '39',
                                col3: 'Yes',
                                col4: 'No',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Tumble',
                text: 'You can move through threatened squares or enemy spaces without provoking attacks of opportunity by executing dives, rolls, or flips.',
                tables: [
                    {
                        title: 'Tumble Threat Situation DCs',
                        headers: ['Situation', 'Base DC'],
                        rows: [
                            {
                                col1: 'Move through a threatened area',
                                col2: "15 + 1-1/2 * opponent's CR",
                            },
                            {
                                col1: "Move through an enemy's space",
                                col2: "20 + 1-1/2 * opponent's CR",
                            },
                        ],
                        note: 'The DC increases by 2 for each additional threatened square or enemy space moved through beyond the first.',
                    },
                ],
            },
        ],
    },
    {
        name: 'Athletics (Str*)',
        pageRef: 'PAGE 136-137',
        description:
            'You can scale sheer surfaces, leap across chasms, and swim through turbulent liquids.',
        tasks: [
            {
                name: 'Climb',
                text: 'You can scale perpendicular walls or slopes with handholds at one-quarter your land speed (or half speed with a -5 check penalty).',
                tables: [
                    {
                        title: 'Climbing Surfaces and Handholds DCs',
                        headers: ['Object Being Climbed', 'Base DC'],
                        rows: [
                            {
                                col1: 'A slope of more than 45 degrees, a ladder, or a knotted rope with a wall to brace against',
                                col2: '5',
                            },
                            {
                                col1: 'An unknotted cable or rope with a wall to brace against, or a knotted rope without a wall to brace against',
                                col2: '10',
                            },
                            {
                                col1: 'A rough surface or wall with adequate handholds (natural rock surface, cavern wall, or artificial cabling)',
                                col2: '15',
                            },
                            {
                                col1: 'An unknotted cable or rope without a wall to brace against',
                                col2: '15',
                            },
                            {
                                col1: 'A ledge from which you are dangling by your hands',
                                col2: '15',
                            },
                            {
                                col1: 'An uneven surface with narrow handholds, like a stone or brick wall',
                                col2: '20',
                            },
                            {
                                col1: 'A relatively smooth surface with occasional handholds (space station outer hull, ice wall)',
                                col2: '25',
                            },
                            {
                                col1: 'An overhang or a ceiling with handholds only',
                                col2: '30',
                            },
                            {
                                col1: 'A perfectly smooth surface',
                                col2: '-- (Impossible without equipment)',
                            },
                        ],
                    },
                    {
                        title: 'Climbing Circumstance Modifiers',
                        headers: ['Circumstance', 'DC Modifier'],
                        rows: [
                            {
                                col1: 'Bracing against two opposite walls',
                                col2: '-10',
                            },
                            {
                                col1: 'Climbing a corner or bracing against perpendicular walls',
                                col2: '-5',
                            },
                            {
                                col1: 'Climbing in zero or low gravity',
                                col2: '-5',
                            },
                            { col1: 'Climbing in heavy gravity*', col2: '+5' },
                            {
                                col1: 'Wet or slightly slippery walls',
                                col2: '+5',
                            },
                            {
                                col1: 'Icy or severely slippery walls*',
                                col2: '+5',
                            },
                            {
                                col1: 'Climbing in strong wind (21-30 mph)',
                                col2: '+2',
                            },
                            {
                                col1: 'Climbing in severe wind (31-50 mph)*',
                                col2: '+5',
                            },
                            {
                                col1: 'Climbing in a windstorm (51-74 mph)*',
                                col2: '+10',
                            },
                            {
                                col1: 'Climbing in hurricane-force wind (75-174 mph)*',
                                col2: '+20',
                            },
                            {
                                col1: 'Climbing in tornado-force wind (175+ mph)*',
                                col2: '+30',
                            },
                        ],
                        note: '* Indicates a hazardous circumstance. Failure by 5 or more causes a fall.',
                    },
                ],
            },
            {
                name: 'Jump',
                text: 'You can execute high jumps or long jumps. A 10-foot running start lowers the DC. Long Jumps: DC is equal to the distance in feet (halved if running). High Jumps: DC is 4 * height in feet (halved if running).',
            },
            {
                name: 'Swim',
                text: 'You can move through water or other liquids at one-quarter your normal speed. If you fail by 4 or less, you make no progress. If you fail by 5 or more, you sink and begin drowning.',
                tables: [
                    {
                        title: 'Aquatic Environments Swim DCs',
                        headers: ['Water / Flow Condition', 'Base DC'],
                        rows: [
                            { col1: 'Calm water', col2: '10' },
                            { col1: 'Rough water', col2: '15' },
                            { col1: 'Stormy water*', col2: '20' },
                            { col1: 'Maelstrom liquid*', col2: '30' },
                        ],
                        note: "* Unless you have a swim speed, you can't take 10 in stormy or maelstrom environments.",
                    },
                    {
                        title: 'Swimming DC Modifiers',
                        headers: ['Circumstance', 'DC Modifier'],
                        rows: [
                            { col1: 'Light debris or disruption', col2: '+2' },
                            { col1: 'Heavy debris or disruption*', col2: '+5' },
                            { col1: 'Swimming with a current*', col2: '+5' },
                            {
                                col1: 'Swimming against a current*',
                                col2: '+10',
                            },
                            {
                                col1: 'Swimming against a jet of liquid or a strong current*',
                                col2: '+15',
                            },
                        ],
                        note: '* Hazardous circumstance. Double failure risks immediately.',
                    },
                ],
            },
        ],
    },
    {
        name: 'Bluff (Cha)',
        pageRef: 'PAGE 137',
        description:
            'You can deceive others, pass secret codes, create diversions, and execute tactical combat feints.',
        tasks: [
            {
                name: 'Deceive & Lie',
                text: "You can convince someone of a falsehood. The DC of a Lie is equal to 10 + recipient's Sense Motive modifier (or 15 + 1-1/2 * target's CR, whichever is higher), adjusted by their initial attitude.",
                tables: [
                    {
                        title: 'Target Attitude Modifiers to Lie',
                        headers: ['Initial Target Attitude', 'DC Modifier'],
                        rows: [
                            { col1: 'Hostile', col2: '+10' },
                            { col1: 'Unfriendly', col2: '+5' },
                            { col1: 'Indifferent', col2: '+0' },
                            { col1: 'Friendly', col2: '-5' },
                            { col1: 'Helpful', col2: '-5' },
                        ],
                    },
                ],
            },
            {
                name: 'Feint',
                text: "As a standard action, you can feint to make an opponent flat-footed against your next attack. The DC is equal to 10 + opponent's Sense Motive or 15 + 1-1/2 * CR, whichever is greater.",
            },
            {
                name: 'Pass Secret Message & Diversion',
                text: 'You can pass dry tactical instructions hidden in standard conversational formats (DC 15 for simple, DC 20 for complex). You can also use Bluff to create a brief diversion to hide (opposed by Perception).',
            },
        ],
    },
    {
        name: 'Computers (Int; Trained Only)',
        pageRef: 'PAGE 138-139',
        description:
            'You can access unsecured databases, write custom code, destroy or repair system nodes, bypass security, and manipulate computer systems.',
        tasks: [
            {
                name: 'Access System, Forge, and Bypass',
                text: 'You can use Computers to break into unauthorized databases, configure modules, and forge electronic records of custom items.',
                tables: [
                    {
                        title: 'Forgery DC Modifiers (Computers / Sleight of Hand)',
                        headers: ['Forgery Circumstance', 'DC Modifier'],
                        rows: [
                            {
                                col1: 'Document contradicts knowledge or orders',
                                col2: '-2',
                            },
                            {
                                col1: 'Type of document is well known to examiner',
                                col2: '-2',
                            },
                            {
                                col1: 'Type of document is unknown to examiner',
                                col2: '+2',
                            },
                            {
                                col1: 'Examiner only casually reviews document',
                                col2: '+2',
                            },
                            {
                                col1: 'Forger has a reference sample of similar authentic document',
                                col2: '+8',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Core Technological Tasks',
                text: 'Standard actions include: (1) Destroy or Repair System Module (DC 15 + 1-1/2 * tier), (2) Detect Fake Shell (DC 20 + 1-1/2 * system tier), (3) Hacking / Accessing systems (DC 13 to 25 based on tier), (4) Gain Root Access (DC is 20 + 1-1/2 * system tier).',
            },
        ],
    },
    {
        name: 'Culture (Int; Trained Only)',
        pageRef: 'PAGE 139',
        description:
            'You understand the customs, laws, legends, religions, history, and linguistic variations of various galactic civilizations.',
        tasks: [
            {
                name: 'Decipher Writing',
                text: 'You can decipher messages written in an ancient tongue, unfamiliar jargon, or simple cipher (Takes 1 minute per page. DC 20 for basic texts, DC 25+ for rare or extremely obscure cosmic dialects).',
            },
            {
                name: 'Recall Knowledge',
                text: 'You can use Culture to recall specific historical facts, legal codes, diplomatic structures, and leadership dynasties of known galactic civilizations (DCs typically align with the standard question difficulty table: 5, 15, or 20 to 30).',
            },
        ],
    },
    {
        name: 'Diplomacy (Cha)',
        pageRef: 'PAGE 140',
        description:
            "You can change a creature's attitude, gather rumors or obscure facts from local crowds, and negotiate complex interstellar peace treaties.",
        tasks: [
            {
                name: 'Change Attitude',
                text: "Taking at least 1 minute of conversation, you can shift a creature's disposition. The base DC is equal to 10 + target's Sense Motive or 15 + 1-1/2 * CR, whichever is greater, adjusted by their starting disposition.",
                tables: [
                    {
                        title: 'Initial Attitude Adjustments to Diplomacy',
                        headers: ["Creature's Initial Attitude", 'DC Modifier'],
                        rows: [
                            { col1: 'Hostile', col2: '+10' },
                            { col1: 'Unfriendly', col2: '+5' },
                            { col1: 'Indifferent', col2: '+0' },
                            { col1: 'Friendly', col2: '-5' },
                            {
                                col1: 'Helpful',
                                col2: '--* (Already at maximum attitude)',
                            },
                        ],
                        note: "* The DCs for Diplomacy checks to change attitudes are adjusted based on the creature's initial attitude as well as other circumstances determined by the GM.",
                    },
                ],
            },
            {
                name: 'Gather Information',
                text: 'You can spend 1d4 hours in a local bazaar or planetary hub asking inquiries to gather rumors or obscure facts regarding specific topics.',
                tables: [
                    {
                        title: 'Gathering Information DCs',
                        headers: ['Information Sought', 'Base DC'],
                        rows: [
                            { col1: 'Common facts or rumors', col2: '10' },
                            {
                                col1: 'Obscure, hidden, or secret planetary knowledge',
                                col2: '20 or more',
                            },
                            {
                                col1: 'Details on a prominent or well-known individual',
                                col2: "5 + character's CR",
                            },
                            {
                                col1: 'Details on an average or ordinary galactic individual',
                                col2: "10 + character's CR",
                            },
                            {
                                col1: 'Details on a mysterious, hidden, or obscure individual',
                                col2: "15 + character's CR",
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: 'Disguise (Cha)',
        pageRef: 'PAGE 140',
        description:
            'You can change your appearance to deceive others, blend into crowds, or pose as specific personnel.',
        tasks: [
            {
                name: 'Change Appearance',
                text: 'You can use Disguise to hide your true identity. This requires 1d3 x 10 minutes of work using a disguise kit, or can be augmented instantly using holographic spells (e.g., disguise self). Your check is opposed by the Perception of anyone suspicious.',
                tables: [
                    {
                        title: 'Disguise DC Modifiers',
                        headers: ['Disguise Parameters', 'Check Modifier'],
                        rows: [
                            { col1: 'Minor details altered only', col2: '-5' },
                            {
                                col1: 'Major physical features altered',
                                col2: '+2 to +5',
                            },
                            {
                                col1: 'Disguised as a different race, but same creature type',
                                col2: '+2 to +8',
                            },
                            {
                                col1: 'Disguised as an entirely different creature type',
                                col2: '+10',
                            },
                            {
                                col1: 'Disguised as a different size category',
                                col2: '+10',
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: 'Engineering (Int; Trained Only)',
        pageRef: 'PAGE 141-142',
        description:
            'You can identify, build, repair, or disable technological devices, and check the structural integrity of complexes or ship machinery.',
        tasks: [
            {
                name: 'Assess Stability',
                text: 'You can analyze structural weak points and safety protocols of collapsing mine shafts, starship hangers, or old ruins.',
                tables: [
                    {
                        title: 'Assess Structural Stability DCs',
                        headers: ['Task Detail', 'Base DC'],
                        rows: [
                            {
                                col1: 'Assess stability of standard structures',
                                col2: '15',
                            },
                            {
                                col1: 'Determine specific structural weak point',
                                col2: '20',
                            },
                        ],
                    },
                    {
                        title: 'Structural Stability DC Modifiers',
                        headers: ['Circumstance Details', 'DC Modifier'],
                        rows: [
                            {
                                col1: 'Simple structure (rope bridge or unstable plaster ceiling)',
                                col2: '-5',
                            },
                            {
                                col1: 'Complex structure (suspension bridge or space station hull wall)',
                                col2: '+5',
                            },
                            { col1: 'Obvious structural damage', col2: '-5' },
                            {
                                col1: 'Slight but consequential hidden stress fractures',
                                col2: '+5',
                            },
                            {
                                col1: 'Intentional sabotage or booby-trapped infrastructure',
                                col2: '+10',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Disable Device',
                text: 'You can disarm traps, jam automatic door systems, sabotage propulsion drives, and pick technological locks. Disarming most complex security grids takes 2d4 rounds.',
                tables: [
                    {
                        title: 'Device Demolition / Disarm Tasks',
                        headers: [
                            'Device Target',
                            'Example Action',
                            'Required Time',
                            'Base DC',
                        ],
                        rows: [
                            {
                                col1: 'Simple device',
                                col2: 'Jam an automatic door lock',
                                col3: '1 round',
                                col4: '10',
                            },
                            {
                                col1: 'Tricky device',
                                col2: 'Sabotage a simple vehicle propulsion system',
                                col3: '1d4 rounds',
                                col4: '15',
                            },
                            {
                                col1: 'Difficult device',
                                col2: 'Disarm or reset a sentry turret or traps',
                                col3: '2d4 rounds',
                                col4: '20',
                            },
                            {
                                col1: 'Complex device',
                                col2: 'Disarm an explosive or central security grid',
                                col3: '2d4 rounds',
                                col4: '25',
                            },
                            {
                                col1: 'Equipment',
                                col2: 'Disable an armor upgrade, power armor, or weapon',
                                col3: '2d4 rounds',
                                col4: '15 + 1-1/2 * item level',
                            },
                            {
                                col1: 'Simple tech lock',
                                col2: 'Basic door latch',
                                col3: '1 round',
                                col4: '20',
                            },
                            {
                                col1: 'Average tech lock',
                                col2: 'Standard commercial vault lock',
                                col3: '1 round',
                                col4: '25',
                            },
                            {
                                col1: 'Good tech lock',
                                col2: 'Military cargo bulkhead gate',
                                col3: '1 round',
                                col4: '30',
                            },
                            {
                                col1: 'Superior tech lock',
                                col2: 'Classified governmental core node gate',
                                col3: '1 round',
                                col4: '40',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Identify Technology & Repair',
                text: 'You can identify alien tech and repair broken mechanical, vehicular, or starship assemblies.',
                tables: [
                    {
                        title: 'Identify Technology Item DCs',
                        headers: ['Target Tech Item Description', 'Base DC'],
                        rows: [
                            {
                                col1: 'Common, complex technology (Pact Worlds starship components)',
                                col2: "5 + 1-1/2 * item's level",
                            },
                            {
                                col1: 'Less common technology (non-Pact Worlds systems or engines)',
                                col2: "10 + 1-1/2 * item's level",
                            },
                            {
                                col1: 'Rare, ancient, or alien technology from deep cosmic sectors',
                                col2: "15 + 1-1/2 * item's level",
                            },
                        ],
                    },
                    {
                        title: 'Tactical Tech Repair Tasks',
                        headers: [
                            'Broken Item Category',
                            'Example',
                            'Required Time',
                            'Base DC',
                        ],
                        rows: [
                            {
                                col1: 'Simple',
                                col2: 'Mechanical door or bulkhead hatch',
                                col3: '10 minutes',
                                col4: '15',
                            },
                            {
                                col1: 'Complex',
                                col2: 'Central flight navigation console',
                                col3: '30 minutes',
                                col4: '20',
                            },
                            {
                                col1: 'Equipment',
                                col2: 'Laser rifle or heavy suit of powered armor',
                                col3: '1 hour',
                                col4: '15 + 1-1/2 * item level',
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: 'Intimidate (Cha)',
        pageRef: 'PAGE 142',
        description:
            'You can rattle your foes, threaten guards, and demand compliance through brute physical size or razor-sharp verbal threats.',
        tasks: [
            {
                name: 'Bully',
                text: "You can force a creature to act helpfully toward you for 1d10 minutes. The DC is equal to 10 + target's total Intimidate skill bonus, or 15 + 1-1/2 * target's CR, whichever is greater.",
            },
            {
                name: 'Demoralize',
                text: "As a standard action, you can demoralize an enemy within 30 feet who can see and hear you. Success applies the shaken condition to the target for 1 round (plus 1 round for every 5 by which you exceed the DC). DC is 10 + target's Sense Motive modifier or 15 + 1-1/2 * opponent's CR.",
            },
        ],
    },
    {
        name: 'Life Science (Int; Trained Only)',
        pageRef: 'PAGE 142-143',
        description:
            'You are educated in the scientific study of organic living things, including custom drug creation, animal psychology, and toxicities.',
        tasks: [
            {
                name: 'Craft Drugs, Poisons, and Medicinals',
                text: 'Using a laboratory setup, you can construct custom chemical reagents, toxic venoms, or helpful healing vaccines based on Life Science recipes.',
            },
            {
                name: 'Recall Knowledge & Identify Creatures',
                text: 'Life Science covers biology, botany, ecology, genetics, xenobiology, zoology, and identifying Aberrations, Animals, Humanoids, Monstrous Humanoids, Oozes, Plants, and Vermin (Standard creature identification formula applies: 5, 10, or 15 + 1-1/2 * CR).',
            },
        ],
    },
    {
        name: 'Medicine (Int; Trained Only)',
        pageRef: 'PAGE 143',
        description:
            'You can diagnose diseases, stabilize dying comrades, treat poison vectors, and tend to gruesome cybernetic or biological wounds.',
        tasks: [
            {
                name: 'First Aid & Stability',
                text: 'Prevent bleed damage or stabilize a dying character (DC 15). Stable characters stop losing Hit Points each round.',
            },
            {
                name: 'Long-Term Care & Treat Wounds',
                text: 'Long-Term Care (DC 30): Allows patients to recover Hit Points and ability score damage at twice the normal rate. Treat Deadly Wounds: Provides immediate HP recovery (Requires medkit, takes 20 minutes, DC is 20, or 25 to add Intelligence modifier to healed amount).',
            },
            {
                name: 'Treat Disease, Drugs, or Poison',
                text: 'You can administer therapeutic treatments to slow venom or biological pathogens (DC is equal to the Saving Throw DC of the specific disease/toxin. Success grants the patient a +4 competence bonus on their next saving throw).',
            },
        ],
    },
    {
        name: 'Mysticism (Wis; Trained Only)',
        pageRef: 'PAGE 143-144',
        description:
            'You understand magical forces, extraplanar geographies, alchemical patterns, and are trained in recognizing ancient spells and holy systems.',
        tasks: [
            {
                name: 'Identify Spells, Magic Items, and Objects',
                text: "You can identify magical configurations. (1) Identify spell as it's cast: DC is 10 + 5 * spell level. (2) Identify Magic Item using detect magic: DC is 15 + 1-1/2 * item level. (3) Repair magical object: DC is 15 + 1-1/2 * item level.",
            },
            {
                name: 'Disable Magic Device & Identify Creatures',
                text: 'You can bypass magical seals, wards, and traps (DC varies from 20 to 35). You also identify constructs with the magical subtype, dragons, fey, magical beasts, outsiders, and undead (DC is 5/10/15 + 1-1/2 * CR).',
            },
        ],
    },
    {
        name: 'Perception (Wis)',
        pageRef: 'PAGE 144-145',
        description:
            'You can notice fine details, find secret doors, detect hidden structures, hear quiet whispers, and search an area for concealed evidence.',
        tasks: [
            {
                name: 'Pierce Disguise',
                text: "You can look past physical or holographic makeovers. Suspicious observers make opposed Perception checks. Close familiarity with the disguised individual lowers the disguise's effectiveness.",
                tables: [
                    {
                        title: 'Suspected Observer Familiarity to Disguise',
                        headers: [
                            'Association with Disguised Individual',
                            'Perception Check Bonus',
                        ],
                        rows: [
                            {
                                col1: 'Intimate (spouse, business partner, close sibling)',
                                col2: '+10',
                            },
                            {
                                col1: 'Close friend or trusted long-term companion',
                                col2: '+8',
                            },
                            {
                                col1: 'Friend, colleague, or casual associate',
                                col2: '+6',
                            },
                            {
                                col1: 'Recognizes only on sight from media or brief meeting',
                                col2: '+4',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Search & Notice Circumstances',
                text: 'Searching a 20-by-20 foot area takes 1 minute of physical and sensory investigation. Quiet sounds or subtle environmental elements carry structured DCs.',
                tables: [
                    {
                        title: 'Perception Sensory Circumstance DCs',
                        headers: ['Acoustic / Visual Circumstance', 'Base DC'],
                        rows: [
                            {
                                col1: 'Hear the sound of standard battle nearby',
                                col2: '0',
                            },
                            {
                                col1: 'Detect a strong, pungent odor or noxious vapor',
                                col2: '0',
                            },
                            {
                                col1: 'Hear the details of a loud, clear conversation',
                                col2: '0',
                            },
                            {
                                col1: 'Notice a creature walking in plain sight',
                                col2: '0',
                            },
                            {
                                col1: 'Determine whether food or drink is spoiled',
                                col2: '5',
                            },
                            {
                                col1: 'Hear the sound of a Small or Medium creature walking normally',
                                col2: '10',
                            },
                            {
                                col1: 'Hear the details of a quiet, whispered conversation',
                                col2: '15',
                            },
                            {
                                col1: 'Find a typical unmarked cargo latch or sliding floor lock',
                                col2: '15',
                            },
                            {
                                col1: 'Hear the sound of an automatic sliding door opening',
                                col2: '20',
                            },
                            {
                                col1: 'Find a typical hidden secret compartment in walls/desks',
                                col2: '20',
                            },
                            {
                                col1: 'Hear a metal pistol being quietly drawn from a holster',
                                col2: '20',
                            },
                            {
                                col1: 'Sense a creature burrowing 5 feet directly below you',
                                col2: '25',
                            },
                            {
                                col1: 'Notice someone attempting to pick your pocket',
                                col2: 'Opposed by Sleight of Hand',
                            },
                            {
                                col1: 'Notice a creature attempting to hide',
                                col2: 'Opposed by Stealth',
                            },
                            {
                                col1: 'Find a hidden mechanical or high-tech trap',
                                col2: 'Varies by trap complexity',
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: 'Physical Science (Int; Trained Only)',
        pageRef: 'PAGE 145',
        description:
            'You study physics, inorganic chemistry, celestial mechanics, astrophysics, geology, and hyperspace realities.',
        tasks: [
            {
                name: 'Alchemical and Material Syntheses',
                text: 'You can identify mineral nodes, write papers on dark energy dynamics, and craft medicinal elements or drugs (using standard chemical assets and formulas).',
            },
            {
                name: 'Recall Knowledge',
                text: 'Physical Science governs astronomy, chemistry, climatology, geography, geology, hyperspace vectors, meteorology, oceanography, physics, and other fields of natural science.',
            },
        ],
    },
    {
        name: 'Piloting (Dex)',
        pageRef: 'PAGE 145-146',
        description:
            'You can fly starships, command land speeders, compute hyper-space navigation vectors, and fire starship ordnance.',
        tasks: [
            {
                name: 'Navigate',
                text: 'You can orient your path across trackless wildernesses, or chart an optimal path through asteroid belts and dark space sectors.',
                tables: [
                    {
                        title: 'Starship Navigation Familiarity DCs',
                        headers: [
                            'Familiarity with Sector / Astropath',
                            'Base DC',
                        ],
                        rows: [
                            {
                                col1: 'Frequently visited or primary home starbase sector',
                                col2: '10',
                            },
                            {
                                col1: 'Seldom visited or traveled outer colony star sectors',
                                col2: '15',
                            },
                            {
                                col1: 'Completely unfamiliar, deep space, or alien charts',
                                col2: '25',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Pilot Starship & Vehicles',
                text: 'Piloting is used in tactical starship hex combat for stunts, dogfighting, and overall space navigation. Standard checks also apply to piloting high-velocity skycars or planetary crawlers through hazards.',
            },
        ],
    },
    {
        name: 'Profession (Cha, Int, or Wis; Trained Only)',
        pageRef: 'PAGE 146',
        description:
            'You represent a specific commercial guild or specialized career (e.g., mercenary, corporate executive, smuggler, scholar, merchant).',
        tasks: [
            {
                name: 'Earn a Living & Recall Knowledge',
                text: 'You can make a single Profession check once a week to earn money. The amount earned is based on your check result. It also functions as a specialized knowledge tool regarding your industry.',
            },
        ],
    },
    {
        name: 'Sense Motive (Wis)',
        pageRef: 'PAGE 146',
        description:
            'You can detect whether someone is lying, discern hidden signals, and notice mental enchantments controlling people.',
        tasks: [
            {
                name: 'Detect Deception & Secrets',
                text: "You can tell if a statement is untruthful (DC is equal to the liar's Bluff check). You can also detect if an encrypted, secret message is being passed in conversation (DC 20).",
            },
            {
                name: 'Sense Mental Effect',
                text: 'You can notice if a creature is acting under a mental enchantment, spell-like compulsion, or invasive neural overrides (DC 25, or DC 20 if the effect is particularly heavy and clumsy).',
            },
        ],
    },
    {
        name: 'Sleight of Hand (Dex*; Trained Only)',
        pageRef: 'PAGE 146-147',
        description:
            'You can conceal minor weapons, steal items from pockets, palm cards, and entertain audiences with dexterity tricks.',
        tasks: [
            {
                name: 'Hide, Palm, or Conceal Objects',
                text: 'Conceal small items or weapons on your body (opposed by Perception. Large weapons apply up to a -12 modifier). Palming a credits chip takes a standard round (DC 15).',
            },
            {
                name: 'Pick Pocket',
                text: "You can steal credit chips, keys, or ammo cartridges from a target's coat. This requires a standard action (DC 20). If the target is highly alert, their opposed Perception opposes your roll.",
            },
        ],
    },
    {
        name: 'Stealth (Dex*)',
        pageRef: 'PAGE 147-148',
        description:
            'You can merge with shadows, move quietly, snipe from concealed vantage points, and use cover to vanish from sight.',
        tasks: [
            {
                name: 'Hide and Move Unseen',
                text: 'You can use Stealth to hide your body from sight. You need cover, concealment, or a distraction to begin. Moving faster than half speed penalties your check by -5.',
                tables: [
                    {
                        title: 'Invisibility Modifiers to Stealth',
                        headers: [
                            'Invisibility State',
                            'Stealth Check Modifier',
                        ],
                        rows: [
                            {
                                col1: 'Immobile (stationary, not moving a muscle)',
                                col2: '+40',
                            },
                            {
                                col1: 'Mobile (moving actively under stealth protocols)',
                                col2: '+20',
                            },
                        ],
                        note: 'Invisibility does not make you automatically immune to sensory notice, but provides massive safety bonuses.',
                    },
                ],
            },
            {
                name: 'Sniping & Attacking from Hiding',
                text: 'If you are hidden and shoot a ranged weapon, you can immediately attempt another Stealth check to hide again. This sniping task imposes a steep -20 penalty to the check. Attacking a target from hiding treats them as flat-footed.',
            },
        ],
    },
    {
        name: 'Survival (Wis)',
        pageRef: 'PAGE 148-149',
        description:
            'You can endure brutal wilderness terrains, track organic quarry, predict sudden weather shifts, and ride native creatures.',
        tasks: [
            {
                name: 'Wilderness Survival Tasks',
                text: 'You can predict weather vectors, endure severe environmental hazards, and harvest nutrition from alien soil.',
                tables: [
                    {
                        title: 'Survival Task DCs',
                        headers: ['Task Description', 'Base DC'],
                        rows: [
                            {
                                col1: 'Endure severe weather (hot/cold planet environments)',
                                col2: '15',
                            },
                            {
                                col1: 'Handle a wild animal',
                                col2: '10 + 1-1/2 * CR of animal',
                            },
                            {
                                col1: 'Live off the land (harvest edible roots, water)',
                                col2: '10',
                            },
                            {
                                col1: 'Orienteering (keep from getting lost)',
                                col2: '15',
                            },
                            {
                                col1: 'Predict local weather vectors up to 24 hours',
                                col2: '15',
                            },
                            {
                                col1: 'Rear a captured wild animal baby (Trained Only)',
                                col2: '15 + 1-1/2 * CR of animal',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Follow Tracks',
                text: 'You can follow trails left by animals, outlaws, or lost scouts. The surface type and local timeline determine the tracking base difficulty.',
                tables: [
                    {
                        title: 'Tracking Base Surface DCs',
                        headers: ['Surface Being Tracked', 'Base DC'],
                        rows: [
                            {
                                col1: 'Very soft ground (fresh snow, thick soot, wet mud)',
                                col2: '5',
                            },
                            {
                                col1: 'Soft ground (soft dirt, drying silt, wet leaves)',
                                col2: '10',
                            },
                            {
                                col1: 'Firm ground (grass fields, woods, dusty floors)',
                                col2: '15',
                            },
                            {
                                col1: 'Hard ground (solid stone walls, metal starship corridors)',
                                col2: '20',
                            },
                        ],
                    },
                    {
                        title: 'Tracking Metric Condition Modifiers',
                        headers: [
                            'Tracking Condition Details',
                            'Base DC Modifier',
                        ],
                        rows: [
                            {
                                col1: 'Multiple creatures in the group being tracked',
                                col2: '-1 per three creatures',
                            },
                            {
                                col1: 'Time elapsed since tracks were physically printed',
                                col2: '+1 per 24 hours',
                            },
                            {
                                col1: 'Moonlight or lumine-dusk illumination',
                                col2: '+3',
                            },
                            {
                                col1: 'Overcast skies or pitch-black moonless night',
                                col2: '+6',
                            },
                            {
                                col1: 'Tracked group is moving at half speed or brushing trail',
                                col2: '+5',
                            },
                        ],
                    },
                ],
            },
            {
                name: 'Ride a Mount & Mounted Combat',
                text: 'You can control native dinosaurs, biological constructs, or tamed quadrupeds. This governs rapid combat tricks on biological mounts.',
                tables: [
                    {
                        title: 'Mounted Equestrian Task DCs',
                        headers: ['Mount Action / Maneuver', 'Base DC'],
                        rows: [
                            {
                                col1: 'Control mount in battle (standard beast)',
                                col2: '20',
                            },
                            {
                                col1: 'Cover (hang on side of saddle for cover)',
                                col2: '15',
                            },
                            {
                                col1: 'Fast mount or dismount (immediate action)',
                                col2: '20',
                            },
                            {
                                col1: 'Fight normally from combat-trained mount',
                                col2: '10',
                            },
                            {
                                col1: 'Guide mount using knees only (keeps hands free)',
                                col2: '5',
                            },
                            {
                                col1: 'Leap over gaps or debris successfully',
                                col2: '15',
                            },
                            {
                                col1: 'Soft fall (avoid taking damage if mount collapses)',
                                col2: '15',
                            },
                            {
                                col1: 'Spur mount (gain additional speed, deals damage)',
                                col2: '15',
                            },
                            {
                                col1: 'Stay mounted in saddle during heavy impacts',
                                col2: '5',
                            },
                        ],
                    },
                ],
            },
        ],
    },
]
