/**
 * Starfinder Core Rulebook Feats Database (Pages 152-163)
 * Full textual descriptions, prerequisites, benefit metrics, and full rulebook replicas
 */

export interface FeatTableRow {
    name: string
    isCombat: boolean
    prerequisites: string
    benefit: string
}

export interface FeatDetails {
    name: string
    isCombat: boolean
    pageRef: string
    shortDesc: string
    prerequisites?: string
    benefit: string
    normal?: string
    special?: string
}

export const FEATS_RULES_OVERVIEW = {
    title: 'Feats Overview',
    pageRef: 'PAGE 152',
    intro: "All characters have certain abilities that don't directly stem from their races, classes, or skills. These abilities, called feats, represent specialized talents that can come from a wide range of possible sources. When you select a feat for your character, it can represent advanced training, an arcane ability gained from a strange machine on an abandoned alien planet, a knack picked up during your youth, or nearly anything the GM agrees is reasonable for the campaign.",
    prerequisites:
        "Some feats have prerequisites. A character must have each indicated ability score, feat, base attack bonus, skill, class feature, and other listed quality in order to select or use that feat. She can gain a feat at the same level at which she gains its prerequisites. A character can't use a feat if she loses a prerequisite, but she doesn't lose the feat itself. If at a later time she regains the lost prerequisite, she immediately regains full use of the feat that prerequisite enables.",
    combatFeats:
        "Most feats are general, meaning that no special rules govern them as a group. Others are combat feats, which are feats that can be selected as a bonus feat by a soldier. This designation doesn't restrict characters of other classes from selecting these feats, assuming that they meet the prerequisites.",
    formatName:
        "Feat Name: The feat's name is followed by a basic description of what the feat does. This description is only an explanation of the feat, not the game rules defining how it works.",
    formatPrereq:
        'Prerequisites: A minimum ability score, another feat or feats, a minimum base attack bonus, a minimum number of ranks in one or more skills, or anything else required in order to take the feat. A feat may have more than one prerequisite. This entry is absent if a feat has no prerequisites.',
    formatBenefit:
        "Benefit: What the feat enables the character ('you' in the feat description) to do. A character cannot select a feat more than once unless it specifically says so. If a character somehow has the same feat more than once, the benefits of these feats do not stack unless indicated otherwise. Unless otherwise noted, the term 'level' refers to character level.",
    formatNormal:
        'Normal: This entry lists the normal rules that apply to a character who does not have the feat. A character with the feat, on the other hand, can overcome these limitations. This information can help players understand why the feat is useful. If not having the feat causes no particular drawback, this entry is absent.',
    formatSpecial: 'Special: Additional unusual facts about the feat.',
}

export const FEATS_TABLE_6_1: FeatTableRow[] = [
    {
        name: 'Adaptive Fighting*',
        isCombat: true,
        prerequisites: 'Three or more combat feats',
        benefit:
            "Once per day as a move action, gain the benefit of a combat feat you don't have",
    },
    {
        name: 'Amplified Glitch*',
        isCombat: true,
        prerequisites: 'Computers 3 ranks, Intimidate 3 ranks',
        benefit:
            'Disrupt devices, causing targets to become shaken for 1 round or more',
    },
    {
        name: 'Antagonize',
        isCombat: false,
        prerequisites: 'Diplomacy 5 ranks, Intimidate 5 ranks',
        benefit:
            'Anger a foe, causing it to become off-target and take a -2 penalty to skill checks for 1 round or more',
    },
    {
        name: 'Barricade*',
        isCombat: true,
        prerequisites: 'Engineering 1 rank',
        benefit: 'Create your own fragile cover',
    },
    {
        name: 'Basic Melee Weapon Proficiency*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'No penalty to attacks with basic melee weapons',
    },
    {
        name: 'Advanced Melee Weapon Proficiency*',
        isCombat: true,
        prerequisites: 'Basic Melee Weapon Proficiency',
        benefit: 'No penalty to attacks with advanced melee weapons',
    },
    {
        name: 'Special Weapon Proficiency*',
        isCombat: true,
        prerequisites:
            'Basic Melee Weapon Proficiency or Small Arm Proficiency',
        benefit: 'No penalty to attacks with one special weapon',
    },
    {
        name: 'Blind-Fight*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'Reroll miss chances from concealment',
    },
    {
        name: 'Bodyguard*',
        isCombat: true,
        prerequisites: '--',
        benefit: "Add a +2 bonus to an adjacent ally's AC as a reaction",
    },
    {
        name: "In Harm's Way*",
        isCombat: true,
        prerequisites: 'Bodyguard',
        benefit:
            'Take the damage of a successful attack against an adjacent ally',
    },
    {
        name: 'Cleave*',
        isCombat: true,
        prerequisites: 'Str 13, base attack bonus +1',
        benefit: 'Make an additional melee attack if the first one hits',
    },
    {
        name: 'Great Cleave*',
        isCombat: true,
        prerequisites: 'Str 13, Cleave, base attack bonus +4',
        benefit:
            'Make an additional melee attack after each melee attack that hits',
    },
    {
        name: 'Climbing Master',
        isCombat: false,
        prerequisites: 'Athletics 5 ranks',
        benefit: 'Gain a climb speed equal to your base speed',
    },
    {
        name: 'Combat Casting*',
        isCombat: true,
        prerequisites: 'Ability to cast 2nd-level spells',
        benefit:
            '+2 bonus to AC and saves against attacks of opportunity when casting spells',
    },
    {
        name: 'Connection Inkling',
        isCombat: false,
        prerequisites: 'Wis 15, character level 5th, no mystic levels',
        benefit: 'Gain the ability to cast minor mystic spells',
    },
    {
        name: 'Coordinated Shot*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit:
            'Allies gain a +1 bonus to ranged attacks against foes you threaten',
    },
    {
        name: 'Deadly Aim*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit: 'Take a -2 penalty to weapon attacks to deal extra damage',
    },
    {
        name: 'Deflect Projectiles*',
        isCombat: true,
        prerequisites: 'Base attack bonus +8',
        benefit: 'Spend 1 Resolve Point to attempt to avoid a ranged attack',
    },
    {
        name: 'Reflect Projectiles*',
        isCombat: true,
        prerequisites: 'Deflect Projectiles, base attack bonus +16',
        benefit: 'Spend 1 Resolve Point to attempt to redirect a ranged attack',
    },
    {
        name: 'Diehard',
        isCombat: false,
        prerequisites: '--',
        benefit:
            'You can spend Resolve Points to stabilize and to stay in the fight in the same round',
    },
    {
        name: 'Dive for Cover*',
        isCombat: true,
        prerequisites: 'Base Reflex save bonus +2',
        benefit: 'Fall prone in an adjacent square to roll a Reflex save twice',
    },
    {
        name: 'Diversion',
        isCombat: false,
        prerequisites: '--',
        benefit:
            'Use Bluff to create a distraction so that your allies can hide',
    },
    {
        name: 'Drag Down*',
        isCombat: true,
        prerequisites: '--',
        benefit:
            'When you are tripped, you can attempt to trip an adjacent foe',
    },
    {
        name: 'Enhanced Resistance',
        isCombat: false,
        prerequisites: 'Base attack bonus +4',
        benefit: 'Gain damage reduction or energy resistance',
    },
    {
        name: 'Extra Resolve',
        isCombat: false,
        prerequisites: 'Character level 5th',
        benefit: 'Gain 2 additional Resolve Points',
    },
    {
        name: 'Far Shot*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit: 'Reduce penalty due to range increments',
    },
    {
        name: 'Fast Talk',
        isCombat: false,
        prerequisites: 'Bluff 5 ranks',
        benefit:
            'Baffle a potential foe, causing it to be surprised when combat begins',
    },
    {
        name: 'Fleet*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'Increase your base speed',
    },
    {
        name: 'Fusillade*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1, 4 or more arms',
        benefit: 'Make an automatic-mode attack with multiple small arms',
    },
    {
        name: 'Great Fortitude',
        isCombat: false,
        prerequisites: '--',
        benefit: '+2 bonus to Fortitude saves',
    },
    {
        name: 'Improved Great Fortitude',
        isCombat: false,
        prerequisites: 'Great Fortitude, character level 5th',
        benefit: 'Spend 1 Resolve Point to reroll a Fortitude save',
    },
    {
        name: 'Grenade Proficiency*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'No penalty to attacks made with grenades',
    },
    {
        name: 'Harm Undead',
        isCombat: false,
        prerequisites: 'Healing channel connection power, mystic level 1st',
        benefit:
            'Expend a spell slot for healing channel to also damage undead',
    },
    {
        name: 'Improved Combat Maneuver*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit: '+4 bonus to perform one combat maneuver',
    },
    {
        name: 'Pull the Pin*',
        isCombat: true,
        prerequisites: 'Improved Combat Maneuver (disarm)',
        benefit: "Perform a disarm to activate a foe's grenade",
    },
    {
        name: 'Improved Critical*',
        isCombat: true,
        prerequisites: 'Base attack bonus +8',
        benefit:
            'The DC to resist the critical effects of your critical hits increases by 2',
    },
    {
        name: 'Improved Feint*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'Use Bluff to feint as a move action',
    },
    {
        name: 'Greater Feint*',
        isCombat: true,
        prerequisites: 'Improved Feint, base attack bonus +6',
        benefit: 'Foes you feint against are flat-footed for 1 round',
    },
    {
        name: 'Improved Initiative*',
        isCombat: true,
        prerequisites: '--',
        benefit: '+4 bonus to initiative checks',
    },
    {
        name: 'Improved Unarmed Strike*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'Deal more damage and threaten squares with unarmed strikes',
    },
    {
        name: 'Iron Will',
        isCombat: false,
        prerequisites: '--',
        benefit: '+2 bonus to Will saves',
    },
    {
        name: 'Improved Iron Will',
        isCombat: false,
        prerequisites: 'Iron Will, character level 5th',
        benefit: 'Spend 1 Resolve Point to reroll a Will save',
    },
    {
        name: 'Jet Dash',
        isCombat: false,
        prerequisites: '--',
        benefit:
            'Move faster when running, double height and distance when jumping',
    },
    {
        name: 'Kip Up*',
        isCombat: true,
        prerequisites: 'Acrobatics 1 rank',
        benefit: 'Stand from prone as a swift action',
    },
    {
        name: 'Light Armor Proficiency*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'No penalty to attack rolls while wearing light armor',
    },
    {
        name: 'Heavy Armor Proficiency*',
        isCombat: true,
        prerequisites: 'Str 13, Light Armor Proficiency',
        benefit: 'No penalty to attack rolls while wearing heavy armor',
    },
    {
        name: 'Powered Armor Proficiency*',
        isCombat: true,
        prerequisites:
            'Str 13, Light Armor Proficiency, Heavy Armor Proficiency, base attack bonus +5',
        benefit: 'No penalty to attack rolls while wearing powered armor',
    },
    {
        name: 'Lightning Reflexes',
        isCombat: false,
        prerequisites: '--',
        benefit: '+2 bonus to Reflex saves',
    },
    {
        name: 'Improved Lightning Reflexes',
        isCombat: false,
        prerequisites: 'Lightning Reflexes, character level 5th',
        benefit: 'Spend 1 Resolve Point to reroll a Reflex save',
    },
    {
        name: 'Lunge*',
        isCombat: true,
        prerequisites: 'Base attack bonus +6',
        benefit:
            'Increase reach of melee attacks by 5 feet until the end of your turn',
    },
    {
        name: 'Master Crafter',
        isCombat: false,
        prerequisites:
            'Computers, Engineering, Life Science, Mysticism, Physical Science, or Profession 5 ranks',
        benefit: 'Craft items in half the normal time',
    },
    {
        name: 'Medical Expert',
        isCombat: false,
        prerequisites:
            'Life Science 1 rank, Medicine 1 rank, Physical Science 1 rank',
        benefit:
            'Treat deadly wounds more quickly, and provide long-term care without a medical lab',
    },
    {
        name: 'Minor Psychic Power',
        isCombat: false,
        prerequisites: 'Cha 11',
        benefit: 'Cast a 0-level spell as a spell-like ability 3/day',
    },
    {
        name: 'Psychic Power',
        isCombat: false,
        prerequisites: 'Cha 13, Minor Psychic Power, character level 4th',
        benefit: 'Cast a 1st-level spell as a spell-like ability 1/day',
    },
    {
        name: 'Major Psychic Power',
        isCombat: false,
        prerequisites:
            'Cha 15, Minor Psychic Power, Psychic Power, character level 7th',
        benefit: 'Cast a 2nd-level spell as a spell-like ability 1/day',
    },
    {
        name: 'Mobility*',
        isCombat: true,
        prerequisites: 'Dex 13',
        benefit: '+4 bonus to AC against attacks of opportunity from movement',
    },
    {
        name: 'Agile Casting',
        isCombat: false,
        prerequisites:
            'Key ability score 15, Dex 15, Mobility, caster level 4th',
        benefit: 'Cast a spell at any point during movement',
    },
    {
        name: 'Shot on the Run*',
        isCombat: true,
        prerequisites: 'Dex 15, Mobility, base attack bonus +4',
        benefit: 'Make a ranged attack at any point during movement',
    },
    {
        name: 'Parting Shot*',
        isCombat: true,
        prerequisites:
            'Dex 15, Mobility, Shot on the Run, base attack bonus +6',
        benefit: 'Make a single ranged attack when withdrawing',
    },
    {
        name: 'Sidestep*',
        isCombat: true,
        prerequisites: 'Dex 15, Mobility or trick attack',
        benefit:
            'Take guarded step as a reaction when a foe misses you with melee attack',
    },
    {
        name: 'Improved Sidestep*',
        isCombat: true,
        prerequisites:
            'Dex 17, Mobility or trick attack class feature, Sidestep',
        benefit: 'Reduce penalties from Sidestep',
    },
    {
        name: 'Spring Attack*',
        isCombat: true,
        prerequisites: 'Dex 15, base attack bonus +4',
        benefit: 'Move before and after a melee attack',
    },
    {
        name: 'Multi-Weapon Fighting*',
        isCombat: true,
        prerequisites: '--',
        benefit:
            'Reduce the penalty for full attacks when using multiple small arms or operative melee weapons',
    },
    {
        name: 'Mystic Strike*',
        isCombat: true,
        prerequisites: 'Ability to cast spells',
        benefit: 'Melee and ranged attacks count as magic',
    },
    {
        name: 'Nimble Moves*',
        isCombat: true,
        prerequisites: 'Dex 15',
        benefit: 'Ignore 20 feet of difficult terrain when you move',
    },
    {
        name: 'Opening Volley*',
        isCombat: true,
        prerequisites: '--',
        benefit:
            '+2 bonus to a melee attack against a target you damaged with a ranged attack',
    },
    {
        name: 'Penetrating Attack*',
        isCombat: true,
        prerequisites: 'Base attack bonus +12',
        benefit:
            "Reduce enemy's DR and energy resistance against your weapons by 5",
    },
    {
        name: 'Penetrating Spell',
        isCombat: false,
        prerequisites: 'Ability to cast 4th-level spells',
        benefit:
            "Reduce enemy's DR and energy resistance against your spells by 5",
    },
    {
        name: 'Quick Draw*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit: 'Draw a weapon as a swift action',
    },
    {
        name: 'Skill Focus',
        isCombat: false,
        prerequisites: '--',
        benefit: '+3 insight bonus to one skill',
    },
    {
        name: 'Skill Synergy',
        isCombat: false,
        prerequisites: '--',
        benefit:
            'Gain two new class skills or a +2 insight bonus to those skills',
    },
    {
        name: 'Sky Jockey',
        isCombat: false,
        prerequisites: 'Piloting 5 ranks',
        benefit: 'Make jetpacks, vehicles, and starships go faster',
    },
    {
        name: 'Slippery Shooter*',
        isCombat: true,
        prerequisites: 'Dex 15, base attack bonus +6',
        benefit:
            '+3 bonus to AC against attacks of opportunity when making ranged attacks',
    },
    {
        name: 'Small Arm Proficiency*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'No penalty to attacks with small arms',
    },
    {
        name: 'Longarm Proficiency*',
        isCombat: true,
        prerequisites: 'Small Arm Proficiency',
        benefit: 'No penalty to attacks with longarms',
    },
    {
        name: 'Heavy Weapon Proficiency*',
        isCombat: true,
        prerequisites: 'Str 13, Longarm Proficiency, Small Arm Proficiency',
        benefit: 'No penalty to attacks with heavy weapons',
    },
    {
        name: 'Special Weapon Proficiency*',
        isCombat: true,
        prerequisites:
            'Basic Melee Weapon Proficiency or Small Arm Proficiency',
        benefit: 'No penalty to attacks with one special weapon',
    },
    {
        name: 'Sniper Weapon Proficiency*',
        isCombat: true,
        prerequisites: '--',
        benefit: 'No penalty to attacks with sniper weapons',
    },
    {
        name: 'Spell Focus',
        isCombat: false,
        prerequisites: 'Ability to cast spells, character level 3rd',
        benefit: 'DCs of spells you cast increase',
    },
    {
        name: 'Spell Penetration',
        isCombat: false,
        prerequisites: '--',
        benefit: '+2 bonus to caster level checks to overcome SR',
    },
    {
        name: 'Greater Spell Penetration',
        isCombat: false,
        prerequisites: 'Spell Penetration',
        benefit: 'Additional +2 bonus to caster level checks to overcome SR',
    },
    {
        name: 'Spellbane',
        isCombat: false,
        prerequisites: 'Unable to cast spells or use spell-like abilities',
        benefit:
            '+2 insight bonus to saving throws against spells and spell-like abilities',
    },
    {
        name: 'Spry Cover*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit:
            "Covering fire grants a +4 bonus to an ally's Acrobatics check to tumble",
    },
    {
        name: 'Stand Still*',
        isCombat: true,
        prerequisites: '--',
        benefit: "Make an attack of opportunity to stop a foe's movement",
    },
    {
        name: 'Improved Stand Still*',
        isCombat: true,
        prerequisites: 'Stand Still',
        benefit: '+4 bonus to melee attacks with Stand Still',
    },
    {
        name: 'Step Up*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit: 'Take a guarded step as a reaction to an adjacent foe moving',
    },
    {
        name: 'Step Up and Strike*',
        isCombat: true,
        prerequisites: 'Dex 13, Step Up, base attack bonus +6',
        benefit: 'Make an attack of opportunity as part of Step Up',
    },
    {
        name: 'Suppressive Fire*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1, proficiency with heavy weapons',
        benefit: 'Provide covering fire or harrying fire in an area',
    },
    {
        name: 'Strike Back*',
        isCombat: true,
        prerequisites: 'Base attack bonus +1',
        benefit:
            'Ready an action to make a melee attack against a foe with reach',
    },
    {
        name: 'Swimming Master',
        isCombat: false,
        prerequisites: 'Athletics 5 ranks',
        benefit: 'Gain a swim speed equal to your base speed',
    },
    {
        name: 'Technomantic Dabbler',
        isCombat: false,
        prerequisites: 'Int 15, character level 5th, no levels in technomancer',
        benefit: 'Gain the ability to cast minor technomancer spells',
    },
    {
        name: 'Toughness',
        isCombat: false,
        prerequisites: '--',
        benefit: '+1 Stamina Point per character level and other bonuses',
    },
    {
        name: 'Unfriendly Fire*',
        isCombat: true,
        prerequisites: 'Bluff 5 ranks',
        benefit:
            'Trick an attacker into shooting at another enemy adjacent to you',
    },
    {
        name: 'Veiled Threat',
        isCombat: false,
        prerequisites: 'Cha 15, Intimidate 1 rank',
        benefit: "Intimidated foe doesn't become hostile",
    },
    {
        name: 'Weapon Focus*',
        isCombat: true,
        prerequisites: 'Proficiency with selected weapon type',
        benefit: '+1 bonus to attack rolls with selected weapon type',
    },
    {
        name: 'Versatile Focus*',
        isCombat: true,
        prerequisites: 'Weapon Focus',
        benefit:
            '+1 bonus to attack rolls with all weapon types you are proficient with',
    },
    {
        name: 'Weapon Specialization*',
        isCombat: true,
        prerequisites:
            'Character level 3rd, proficiency with selected weapon type',
        benefit: 'Deal extra damage with selected weapon type',
    },
    {
        name: 'Versatile Specialization*',
        isCombat: true,
        prerequisites: 'Weapon Specialization, character level 3rd',
        benefit:
            'Deal extra damage with all weapon types you are proficient with',
    },
]

export const INDIVIDUAL_FEATS_DETAIL: FeatDetails[] = [
    {
        name: 'Adaptive Fighting (Combat)',
        isCombat: true,
        pageRef: 'PAGE 154',
        shortDesc:
            'You can adjust your fighting style to match specific conditions during combat.',
        prerequisites: 'Three or more combat feats.',
        benefit:
            "Select three combat feats that you do not have but whose prerequisites you meet. Once per day as a move action, you can gain the benefit of one of these feats for 1 minute. Each time you gain a level, you can replace one of these three selected feats with a different feat that you don't have but meet the prerequisites for.",
    },
    {
        name: 'Advanced Melee Weapon Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGES 154-155',
        shortDesc: 'You know how to use advanced melee weapons.',
        prerequisites: 'Proficiency with basic melee weapons.',
        benefit:
            'You gain proficiency in advanced melee weapons (see Weapon Proficiency on page 243).',
    },
    {
        name: 'Agile Casting',
        isCombat: false,
        pageRef: 'PAGE 155',
        shortDesc:
            'You can move, cast a spell, and move again before foes react.',
        prerequisites:
            'Key ability score 15, Dex 15, Mobility, caster level 4th.',
        benefit:
            'As a full action, you can move up to your speed and cast a single spell with a casting time of one standard action or less at any point during your movement. If you have a supernatural ability that can be activated as a standard action or less, you can instead use that ability at any point during your movement.',
        normal: 'You can move only before or after casting a spell, not both.',
    },
    {
        name: 'Amplified Glitch (Combat)',
        isCombat: true,
        pageRef: 'PAGE 155',
        shortDesc:
            'You can create sudden distractions with technological devices.',
        prerequisites: 'Computers 3 ranks, Intimidate 3 ranks.',
        benefit:
            'As a standard action, you can wirelessly introduce a fast-acting virus into nearby technological devices to briefly cause them to malfunction in loud, surprising ways. You can use this ability on one target creature per character level, no two of which can be more than 30 feet apart. Each target must either be carrying technological devices or be within sight and hearing of such devices. While the locations of such devices are up to the GM, most public spaces (aside from technologically underdeveloped areas) contain enough technology for this feat to function. Your glitch causes alarms to go off, automated devices to spin and flail, readouts to flash brightly, and so on. With a successful Computers check (DC = 15 + 1 per target + 1-1/2 * the CR of the highest-CR target), all targets are shaken for 1 round, plus 1 additional round for every 5 by which your result exceeds the DC. Once you have targeted a creature with this feat, that foe is immune to this ability for 24 hours.',
    },
    {
        name: 'Antagonize',
        isCombat: false,
        pageRef: 'PAGE 155',
        shortDesc: 'You know how to make foes extremely angry with you.',
        prerequisites: 'Diplomacy 5 ranks, Intimidate 5 ranks.',
        benefit:
            "As a standard action, you can antagonize a foe that can see and hear you by attempting a Diplomacy or Intimidate check (DC = 10 + your opponent's total Sense Motive skill bonus, or 15 + 1-1/2 * the opponent's CR, whichever is higher). If you succeed, the foe is off-target and takes a -2 penalty to all skill checks for 1 round plus 1 additional round for every 5 by which your result exceeds the DC, or until it makes an attack against you, forces you to attempt a saving throw, or damages you (whichever comes first). Once you have attempted to antagonize a foe, that foe is immune to this ability for 24 hours. This is a language-dependent ability.",
    },
    {
        name: 'Barricade (Combat)',
        isCombat: true,
        pageRef: 'PAGE 155',
        shortDesc: 'You are adept at creating quick, temporary cover.',
        prerequisites: 'Engineering 1 rank.',
        benefit:
            "As a move action, you can stack and reinforce objects that are too small or too fragile to provide cover into a single square of adjacent cover. The GM has discretion over whether enough such objects are nearby to allow you to use this ability, but most urban and wilderness settings not specifically described as empty or barren have enough such material to allow at least one such temporary barricade to be built. The barricade grants partial cover against attacks with line of effect that pass through it. If the barricade is in a square that already granted partial cover, it instead grants normal cover. For more information about cover, see page 253. The barricade is temporary and not particularly durable. When determining its hardness and Hit Points, treat it as a piece of equipment with an item level equal to half your total ranks in Engineering (minimum 1st level). Additionally, once it or a creature adjacent to it is hit by an attack, the barricade collapses at the beginning of your turn in 1d4 rounds (unless the barricade is destroyed completely by the attack). There isn't normally enough material for you to build a second barricade in exactly the same space unless you are in a particularly crowded area (as determined by the GM).",
    },
    {
        name: 'Basic Melee Weapon Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 155',
        shortDesc: 'You know how to use basic melee weapons.',
        benefit:
            'You gain proficiency in basic melee weapons (see Weapon Proficiency on page 243).',
    },
    {
        name: 'Blind-Fight (Combat)',
        isCombat: true,
        pageRef: 'PAGE 155',
        shortDesc:
            "You are skilled at attacking opponents you can't clearly see.",
        benefit:
            "In melee, every time you miss because of concealment (see page 253), you can reroll your miss chance percentile roll one time to see if you actually hit (see page 243). You aren't flat-footed against melee attacks from creatures you can't see, and you can withdraw from creatures you can't perceive. You don't need to attempt Acrobatics checks to move at full speed while blinded.",
    },
    {
        name: 'Bodyguard (Combat)',
        isCombat: true,
        pageRef: 'PAGE 155',
        shortDesc:
            'You can attempt to ward off attacks that target nearby allies.',
        benefit:
            'As a reaction when an adjacent ally is attacked, you can grant that ally a +2 circumstance bonus to its AC against that attack. If you do so, you take a -2 penalty to your own Armor Class until the beginning of your next turn.',
    },
    {
        name: 'Cleave (Combat)',
        isCombat: true,
        pageRef: 'PAGE 155',
        shortDesc: 'You can strike two adjacent foes with a single swing.',
        prerequisites: 'Str 13, base attack bonus +1.',
        benefit:
            'As a standard action, you can make a single melee attack against a foe within reach. If you hit, you deal damage normally and can make an additional melee attack (using your full base attack bonus) against a foe that is adjacent to the first and also within reach. You can make only one additional attack per round with this feat. When you use this feat, you take a -2 penalty to your Armor Class until your next turn.',
    },
    {
        name: 'Climbing Master',
        isCombat: false,
        pageRef: 'PAGE 155',
        shortDesc: 'You can climb as well as a monkey or a spider.',
        prerequisites: 'Athletics 5 ranks.',
        benefit: 'You gain a climb speed equal to your land speed.',
    },
    {
        name: 'Combat Casting (Combat)',
        isCombat: true,
        pageRef: 'PAGE 156',
        shortDesc: 'You leave fewer openings when casting a spell.',
        prerequisites: 'Ability to cast 2nd-level spells.',
        benefit:
            'You gain a +2 bonus to your Armor Class and saving throws against attacks of opportunity you provoked by casting a spell and against readied actions triggered by your spellcasting.',
    },
    {
        name: 'Connection Inkling',
        isCombat: false,
        pageRef: 'PAGE 156',
        shortDesc: 'You gain a hint of mystic power.',
        prerequisites: 'Wis 15, character level 5th, no levels in mystic.',
        benefit:
            'Choose two 0-level mystic spells and one 1-level mystic spell. You can cast the 0-level spells at will and the 1-level spell once per day for every 3 character levels you have. Your caster level is equal to your character level, and the key ability score for these spells is Wisdom. If you later gain levels in mystic, you lose the benefits of this feat and can replace it with either Spell Focus or Spell Penetration.',
    },
    {
        name: 'Coordinated Shot (Combat)',
        isCombat: true,
        pageRef: 'PAGE 156',
        shortDesc:
            "You can maneuver a foe to be in the direct line of an ally's fire.",
        prerequisites: 'Base attack bonus +1.',
        benefit:
            'When you are threatening a foe with a melee weapon, any ally that has line of sight to that foe without you granting that foe cover gains a +1 bonus to ranged attack rolls against that foe.',
    },
    {
        name: 'Deadly Aim (Combat)',
        isCombat: true,
        pageRef: 'PAGE 156',
        shortDesc:
            "You can strike your enemies' weak points and deal more damage.",
        prerequisites: 'Base attack bonus +1.',
        benefit:
            "When you take the attack or full attack action with weapons (including a solarian's solar manifestation, but not spells or other special abilities of any kind), you can take a -2 penalty to your attack rolls. If you do, those attacks deal additional damage equal to half your base attack bonus (minimum 1).",
    },
    {
        name: 'Deflect Projectiles (Combat)',
        isCombat: true,
        pageRef: 'PAGE 156',
        shortDesc: 'You can use your melee weapon to deflect attacks.',
        prerequisites: 'Base attack bonus +8.',
        benefit:
            "When you would be hit by a ranged attack from a weapon or spell that deals energy or kinetic damage, you can spend 1 Resolve Point as a reaction to make an attack roll with a nonarchaic melee weapon that deals the same general category of damage (energy or kinetic) with a +5 bonus. If your attack roll is higher than the attack roll that hit you, you deflect the attack with your weapon, and it misses. This doesn't work against area attacks, even against area attacks that have attack rolls like blast weapons, and you can't use this reaction if you aren't capable of making an attack with an appropriate weapon.",
    },
    {
        name: 'Diehard',
        isCombat: false,
        pageRef: 'PAGE 156',
        shortDesc: 'You are especially hard to kill.',
        benefit:
            'When you are dying, you can spend the required Resolve Points to stabilize and 1 Resolve Point to stay in the fight (regaining 1 Hit Point) in the same round.',
        normal: 'You must use Resolve Points to stabilize and to stay in the fight in separate rounds.',
    },
    {
        name: 'Dive for Cover (Combat)',
        isCombat: true,
        pageRef: 'PAGE 156',
        shortDesc: 'You know how to dive out of the area of an effect.',
        prerequisites: 'Base Reflex save bonus +2.',
        benefit:
            'When you attempt a Reflex save against an area attack or area effect, you can fall prone in an adjacent square and roll that Reflex save twice (taking the better result of the two). If you were in a threatened space, this movement provokes attacks of opportunity normally.',
    },
    {
        name: 'Diversion',
        isCombat: false,
        pageRef: 'PAGES 156-157',
        shortDesc:
            'You can draw attention to yourself, allowing your allies to slip away.',
        benefit:
            'When you successfully use Bluff to create a distraction, you can allow an ally to attempt a Stealth check to hide (instead of attempting to hide yourself). You can attempt to allow multiple allies to use Stealth to hide, but you take a -5 penalty to your Bluff check for every ally after the first, and on a failed check no ally can attempt to hide.',
        normal: 'Using Bluff to create a distraction allows only you to attempt a Stealth check to hide.',
    },
    {
        name: 'Drag Down (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc:
            'You are skilled at bringing your opponent down with you when you are knocked prone.',
        benefit:
            'Whenever an opponent successfully uses the trip combat maneuver against you, you can attempt to trip an adjacent opponent as a reaction.',
    },
    {
        name: 'Enhanced Resistance',
        isCombat: false,
        pageRef: 'PAGE 157',
        shortDesc:
            'You have trained your body to resist a particular type of damage.',
        prerequisites: 'Base attack bonus +4.',
        benefit:
            'Choose either kinetic damage or one of acid, cold, electricity, fire, or sonic. If you choose kinetic damage, you gain damage reduction equal to your base attack bonus. If you choose acid, cold, electricity, fire, or sonic, you gain energy resistance against that type of energy equal to your base attack bonus.',
    },
    {
        name: 'Extra Resolve',
        isCombat: false,
        pageRef: 'PAGE 157',
        shortDesc: 'Your resolve is stronger than most.',
        prerequisites: 'Character level 5th.',
        benefit: 'You have 2 additional Resolve Points in your pool.',
    },
    {
        name: 'Far Shot (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc: 'You remain accurate at longer ranges.',
        prerequisites: 'Base attack bonus +1.',
        benefit:
            'You take only a -1 penalty per full range increment between you and your target when using a ranged weapon.',
        normal: 'You take a -2 penalty per full range increment between you and your target.',
    },
    {
        name: 'Fast Talk',
        isCombat: false,
        pageRef: 'PAGE 157',
        shortDesc:
            'You can baffle a foe with chatter to disguise the start of battle.',
        prerequisites: 'Bluff 5 ranks.',
        benefit:
            "You can distract a creature with a confusing barrage of words, causing it to be surprised at the beginning of combat. You can use this ability only on a creature you are able to converse with (it must be able to see or hear you and understand your words) prior to the beginning of combat, and you must continue to converse with it until combat begins. You can't use this ability if you are the one to instigate combat or if you are unaware at the start of combat. When the GM declares that combat has begun, but before initiative is rolled, you can spend 1 Resolve Point to attempt a Bluff check against a single creature that this ability can affect. The DC is equal to 15 + the target's total Perception skill bonus, or 20 + 1-1/2 * the target's CR, whichever is higher. If your check is successful, the target creature is considered unaware at the start of combat, allowing other creatures (including yourself) to act in a surprise round. Once you have attempted to use this ability on a creature, whether or not you succeed, it is immune to this ability for 24 hours.",
    },
    {
        name: 'Fleet (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc: 'You are faster than most.',
        benefit:
            'While you are wearing light or no armor, your land speed increases by 10 feet. When you are encumbered, your land speed instead increases by only 5 feet. When you are overburdened, your speed is reduced to 10 feet.',
    },
    {
        name: 'Fusillade (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc: 'You use your numerous limbs to lay down a hail of fire.',
        prerequisites: 'Base attack bonus +1, four or more arms.',
        benefit:
            'As a full attack when you are wielding four or more identical small arms, you can fire them all simultaneously to duplicate the effects of an automatic weapon. You use all of the ammunition in all the small arms used, and you treat this as an attack in automatic mode. Add all the ammunition expended from all of your small arms when determining the maximum number of creatures you can hit.',
    },
    {
        name: 'Great Cleave (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc: 'You can strike many adjacent foes with a single blow.',
        prerequisites: 'Str 13, Cleave, base attack bonus +4.',
        benefit:
            "If you strike a second target with the Cleave feat, you can spend 1 Resolve Point to make a melee attack against each subsequent foe that is both adjacent to the last target and within your reach, as long as you hit the previous foe. You can't attack an individual foe more than once during this attack action.",
    },
    {
        name: 'Great Fortitude',
        isCombat: false,
        pageRef: 'PAGE 157',
        shortDesc:
            'You are resistant to diseases, poisons, and other maladies.',
        benefit: 'You gain a +2 bonus to Fortitude saving throws.',
    },
    {
        name: 'Greater Feint (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc: 'You are skilled at fooling your opponents in combat.',
        prerequisites: 'Improved Feint, base attack bonus +6.',
        benefit:
            'Whenever you successfully feint in combat, the foe gains the flat-footed condition until the end of your next turn.',
    },
    {
        name: 'Greater Spell Penetration',
        isCombat: false,
        pageRef: 'PAGE 157',
        shortDesc:
            'Your spells break through spell resistance much more easily than most.',
        prerequisites: 'Spell Penetration.',
        benefit:
            "You gain a +2 bonus to caster level checks to overcome a creature's spell resistance. This bonus stacks with the bonus from Spell Penetration.",
    },
    {
        name: 'Grenade Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 157',
        shortDesc: 'You know how to use grenades.',
        benefit:
            'You gain proficiency in grenades (see Weapon Proficiency on page 243).',
    },
    {
        name: 'Harm Undead',
        isCombat: false,
        pageRef: 'PAGES 157-158',
        shortDesc: 'You can use your healing channel to harm undead.',
        prerequisites: 'Healing channel connection power, mystic level 1st.',
        benefit:
            'When you use your healing channel, you can expend a mystic spell slot of the highest level you can cast to also deal damage equal to the amount you heal to all undead foes in the area. The undead can attempt a Will save for half damage, at your usual connection power DC.',
    },
    {
        name: 'Heavy Armor Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: 'You know how to use heavy armor.',
        prerequisites: 'Str 13, proficiency in light armor.',
        benefit: 'You gain proficiency in heavy armor (see page 242).',
    },
    {
        name: 'Heavy Weapon Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: 'You know how to use heavy weapons.',
        prerequisites: 'Str 13, proficiency in small arms and longarms.',
        benefit: 'You gain proficiency in heavy weapons (see page 243).',
    },
    {
        name: 'Improved Combat Maneuver (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc:
            'You are particularly skilled with a specific combat maneuver.',
        prerequisites: 'Base attack bonus +1.',
        benefit:
            'Choose one combat maneuver (bull rush, dirty trick, disarm, grapple, reposition, sunder, or trip). You gain a +4 bonus to your attack roll to resolve that combat maneuver.',
        special:
            "You can take Improved Combat Maneuver multiple times. Its effects don't stack. Each time you take the feat, it applies to a new combat maneuver.",
    },
    {
        name: 'Improved Critical (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: 'Attacks with your chosen weapon are harder to shake off.',
        prerequisites: 'Base attack bonus +8.',
        benefit:
            "When you score a critical hit with a weapon, increase the DC to resist that weapon's critical effect by 2.",
    },
    {
        name: 'Improved Great Fortitude',
        isCombat: false,
        pageRef: 'PAGE 158',
        shortDesc: 'You are more resistant to diseases, poisons, and dangers.',
        prerequisites: 'Great Fortitude, character level 5th.',
        benefit:
            'You can spend 1 RP to reroll a failed Fortitude save (see page 243).',
    },
    {
        name: 'Improved Feint (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: 'You are skilled at fooling your opponents in combat.',
        benefit: 'You can use Bluff to feint in combat as a move action.',
    },
    {
        name: 'Improved Initiative (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: 'Your quick reflexes allow you to react rapidly to danger.',
        benefit: 'You gain a +4 bonus to initiative checks.',
    },
    {
        name: 'Improved Iron Will',
        isCombat: false,
        pageRef: 'PAGE 158',
        shortDesc:
            'Your clarity of thought allows you to resist mental attacks.',
        prerequisites: 'Iron Will, character level 5th.',
        benefit:
            'You can spend 1 RP to reroll a failed Will save (see page 243).',
    },
    {
        name: 'Improved Lightning Reflexes',
        isCombat: false,
        pageRef: 'PAGE 158',
        shortDesc: 'You have a knack for avoiding the dangers all around you.',
        prerequisites: 'Lightning Reflexes, character level 5th.',
        benefit:
            'You can spend 1 RP to reroll a failed Reflex save (see page 243).',
    },
    {
        name: 'Improved Sidestep (Combat)',
        isCombat: true,
        pageRef: 'PAGES 158 / 161',
        shortDesc:
            "You keep your mobility when sidestepping foes' melee attacks.",
        prerequisites:
            'Dex 17, Mobility or trick attack class feature, Sidestep.',
        benefit:
            "After sidestepping an opponent's missed attack using the Sidestep feat, you can still take a guarded step during your next turn, or you can move up to your full speed if you take an action to move during your next turn.",
        normal: "If you use the Sidestep feat, you can't take a guarded step during your next turn and your movement is reduced by 5 feet during your next turn.",
    },
    {
        name: 'Improved Stand Still (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc:
            'You are particularly skilled at stopping foes in their tracks.',
        prerequisites: 'Stand Still.',
        benefit:
            'You gain a +4 bonus to your melee attack roll for Stand Still.',
    },
    {
        name: 'Improved Unarmed Strike (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: 'You have trained to make your unarmed attacks lethal.',
        benefit:
            'Your unarmed attack damage increases to 1d6 at 4th level, 2d6 at 8th level, 3d6 at 12th level, 5d6 at 15th level, and 7d6 at 20th level. You threaten squares within your natural reach with your unarmed strikes even when you do not have a hand free for an unarmed strike.',
        normal: "You don't threaten any squares with unarmed attacks, and you must have a hand free to make an unarmed attack.",
    },
    {
        name: "In Harm's Way (Combat)",
        isCombat: true,
        pageRef: 'PAGE 158',
        shortDesc: "You put yourself in danger's path to save your allies.",
        prerequisites: 'Bodyguard.',
        benefit:
            'When an attack hits an ally whose Armor Class you have increased with the Bodyguard feat, you can intercept the attack. You take all damage and associated effects from that attack, and once you intercept the attack, no other ability can redirect it. This ability takes no action, but you can intercept only one attack in this way each round.',
    },
    {
        name: 'Iron Will',
        isCombat: false,
        pageRef: 'PAGE 158',
        shortDesc: 'You are more resistant to mental effects.',
        benefit: 'You gain a +2 bonus to Will saving throws.',
    },
    {
        name: 'Jet Dash',
        isCombat: false,
        pageRef: 'PAGE 158',
        shortDesc: 'You are swift of foot and can make enormous leaps.',
        benefit:
            "When running, you move six times your land speed. Whenever you jump, double the height and distance you can jump. While running, you don't gain the flat-footed condition.",
        normal: 'You move four times your land speed and gain the flat-footed condition while running.',
    },
    {
        name: 'Kip Up (Combat)',
        isCombat: true,
        pageRef: 'PAGE 158-159',
        shortDesc: 'You can stand up from prone in a hurry.',
        prerequisites: 'Acrobatics 1 rank.',
        benefit:
            'You can stand from prone as a swift action, rather than a move action.',
    },
    {
        name: 'Light Armor Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 159',
        shortDesc: 'You know how to use light armor.',
        benefit:
            'You gain proficiency in light armor (see Armor Proficiency on page 242).',
    },
    {
        name: 'Lightning Reflexes',
        isCombat: false,
        pageRef: 'PAGE 159',
        shortDesc: 'You have faster reflexes than normal.',
        benefit: 'You gain a +2 bonus to Reflex saving throws.',
    },
    {
        name: 'Longarm Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 159',
        shortDesc: 'You know how to use longarms.',
        prerequisites: 'Proficiency in small arms.',
        benefit:
            'You gain proficiency in longarms (see Weapon Proficiency on page 243).',
    },
    {
        name: 'Lunge (Combat)',
        isCombat: true,
        pageRef: 'PAGE 159',
        shortDesc: 'You can strike foes that would normally be out of reach.',
        prerequisites: 'Base attack bonus +6.',
        benefit:
            'You can increase the reach of your melee attacks by 5 feet until the end of your turn by taking a -2 penalty to your Armor Class until the beginning of your next turn. You must decide to use this ability before making any attacks in the round.',
    },
    {
        name: 'Major Psychic Power',
        isCombat: false,
        pageRef: 'PAGE 159',
        shortDesc: 'You have a significant natural psychic ability.',
        prerequisites:
            'Cha 15, Minor Psychic Power, Psychic Power, character level 7th.',
        benefit:
            'Select one of the following 2nd-level spells: augury or status. You can cast this spell once per day as a spell-like ability, using your character level as your caster level.',
    },
    {
        name: 'Master Crafter',
        isCombat: false,
        pageRef: 'PAGE 159',
        shortDesc: 'You can construct things more quickly than most.',
        prerequisites:
            'Computers, Engineering, Life Science, Mysticism, Physical Science, or appropriate Profession 5 ranks.',
        benefit:
            'Choose one skill that allows you to craft items in which you have the required number of ranks. When you craft items using that skill, it takes half the normal time.',
        special:
            'You can take Master Crafter multiple times. Each time you do, it applies to a different skill that meets the prerequisite number of ranks.',
    },
    {
        name: 'Medical Expert',
        isCombat: false,
        pageRef: 'PAGE 159',
        shortDesc:
            'You are an expert at medical science and caring for the ill.',
        prerequisites:
            'Life Science 1 rank, Medicine 1 rank, Physical Science 1 rank.',
        benefit:
            "You can use the Medicine skill in conjunction with a medpatch or sprayflesh to treat deadly wounds as a full action. If you have an ability that enables you to treat deadly wounds more often but with a longer time frame (such as the envoy's surgeon expertise talent), you cannot use this feat to use that ability more quickly. When used in this way, the medpatch or sprayflesh does not perform any of its normal functions. You can also use the Medicine skill to provide long-term care with just a medkit.",
        normal: 'It takes 1 minute to treat deadly wounds, and long-term care requires a medical bay or medical lab.',
    },
    {
        name: 'Minor Psychic Power',
        isCombat: false,
        pageRef: 'PAGE 160',
        shortDesc: 'You have a minor natural psychic ability.',
        prerequisites: 'Cha 11.',
        benefit:
            'Select one of the following 0-level spells: dancing lights, psychokinetic hand, telekinetic projectile, or telepathic message. You can cast this spell three times per day as a spell-like ability, using your character level as your caster level.',
        special:
            'You can select this feat more than once. Each time you do, you must choose a different spell from the list.',
    },
    {
        name: 'Mobility (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc: 'You can easily move past dangerous foes.',
        prerequisites: 'Dex 13.',
        benefit:
            'You gain a +4 bonus to your Armor Class against attacks of opportunity that you provoke by leaving a threatened square.',
    },
    {
        name: 'Multi-Weapon Fighting (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc:
            'You know how to fight with several lighter weapons at once.',
        benefit:
            'When you make a full attack with two or more small arms or with two or more operative melee weapons (see page 184), reduce the penalty for making a full attack by 1.',
    },
    {
        name: 'Mystic Strike (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc: 'Your magical power flows into your weapons.',
        prerequisites: 'Ability to cast spells.',
        benefit:
            'Your melee and ranged attacks count as magic for the purposes of bypassing damage reduction and other situations, such as attacking incorporeal creatures.',
    },
    {
        name: 'Nimble Moves (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc: 'You can move across a single obstacle with ease.',
        prerequisites: 'Dex 15.',
        benefit:
            'You can move through up to 20 feet of difficult terrain each round as if it were normal terrain. This feat allows you to take a guarded step into difficult terrain.',
    },
    {
        name: 'Opening Volley (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc:
            'Your ranged assault leaves your foe disoriented and vulnerable.',
        benefit:
            'Whenever you deal damage to an opponent with a ranged attack on your first turn in a combat, you gain a +2 circumstance bonus to your next melee attack roll against that opponent. This melee attack must occur before the end of your next turn.',
    },
    {
        name: 'Parting Shot (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc:
            'You are an expert skirmisher and are able to take a final shot as you retreat.',
        prerequisites:
            'Dex 15, Mobility, Shot on the Run, base attack bonus +6.',
        benefit:
            "When using the withdraw action, you can make a single ranged attack at any point during your movement. If you have the trick attack class feature and are using an appropriate weapon, you can add your trick attack damage to the attack you make while withdrawing. Once you use this ability, you can't use it again until the next time you regain Stamina Points with a 10-minute rest.",
        normal: "You can't attack when using the withdraw action.",
    },
    {
        name: 'Penetrating Attack (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc:
            'You know how to angle your attacks so that you penetrate defenses.',
        prerequisites: 'Base attack bonus +12.',
        benefit:
            "Reduce your target's energy resistances and damage reduction by 5 against your weapon attacks.",
    },
    {
        name: 'Penetrating Spell',
        isCombat: false,
        pageRef: 'PAGE 160',
        shortDesc:
            'You know how to cast spells so that they penetrate defenses.',
        prerequisites: 'Ability to cast 4th-level spells.',
        benefit:
            "Reduce your target's energy resistances and damage reduction by 5 against your spell damage.",
    },
    {
        name: 'Powered Armored Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc: 'You know how to use powered armor.',
        prerequisites:
            'Str 13, base attack bonus +5, proficiency in light and heavy armor.',
        benefit:
            'You gain proficiency in powered armor (see Armor Proficiency on page 242).',
    },
    {
        name: 'Psychic Power',
        isCombat: false,
        pageRef: 'PAGE 160',
        shortDesc: 'You have a natural psychic ability.',
        prerequisites: 'Cha 13, Minor Psychic Power, character level 4th.',
        benefit:
            'Select one of the following 1st-level spells: comprehend languages, detect thoughts, or mind link. You can cast this spell once per day as a spell-like ability, using your character level as your caster level.',
        special:
            'You can select this feat more than once. Each time you do, you must choose a different spell from the list.',
    },
    {
        name: 'Pull the Pin (Combat)',
        isCombat: true,
        pageRef: 'PAGE 160',
        shortDesc: "You can activate a foe's grenade.",
        prerequisites: 'Improved Combat Maneuver (disarm).',
        benefit:
            "When you make a successful disarm combat maneuver against a foe that you know has grenades, rather than disarming the foe of a weapon, you can activate one grenade in the foe's possession. You can activate only a grenade that is ready to be drawn and thrown (not, for example, a grenade stowed away within an equipment pack). The grenade explodes at the end of your current turn, unless it has a delayed fuse that causes it to go off 1 round or more after it is activated. The foe takes a -2 penalty to the saving throw against this grenade, and the grenade's explosion has half its normal area.",
    },
    {
        name: 'Quick Draw (Combat)',
        isCombat: true,
        pageRef: 'PAGES 160-161',
        shortDesc: 'You can draw weapons faster than most.',
        prerequisites: 'Base attack bonus +1.',
        benefit:
            'You can draw a weapon as a swift action. Additionally, when making an attack using a thrown weapon as an attack or full attack action, you can draw a weapon as part of the action of making a thrown attack with it. You can draw a hidden weapon as a move action.',
        normal: 'You can draw a weapon as a move action, or as part of a move action, and you can draw a hidden weapon as a standard action.',
    },
    {
        name: 'Reflect Projectiles (Combat)',
        isCombat: true,
        pageRef: 'PAGE 161',
        shortDesc: 'You can use your melee weapon to redirect attacks.',
        prerequisites: 'Deflect Projectiles, base attack bonus +16.',
        benefit:
            'When you successfully deflect an attack with the Deflect Projectiles feat, you can spend 1 additional Resolve Point to redirect the attack at a target within 60 feet to which you have line of effect. Make a ranged attack at a -4 penalty against the appropriate Armor Class of the new target. If your attack succeeds, the target is damaged as if it had been the target of the original attack.',
    },
    {
        name: 'Shot on the Run (Combat)',
        isCombat: true,
        pageRef: 'PAGE 161',
        shortDesc:
            'You can move, fire a ranged weapon, and move again before your foes can react.',
        prerequisites: 'Dex 15, Mobility, base attack bonus +4.',
        benefit:
            'As a full action, you can move up to your speed and make a single ranged attack at any point during your movement. If you have the trick attack class feature, you can take your movement from trick attack at any time during a trick attack with a ranged weapon.',
        normal: 'You can move only before or after an attack with a ranged weapon, not both.',
    },
    {
        name: 'Sidestep (Combat)',
        isCombat: true,
        pageRef: 'PAGE 161',
        shortDesc: "You can reposition yourself after a foe's missed swing.",
        prerequisites: 'Dex 15, Mobility or trick attack class feature.',
        benefit:
            "Whenever an opponent misses you with a melee attack, you can take a guarded step as a reaction, as long as you remain within that opponent's threatened area. If you take this step, you can't take a guarded step during your next turn. If you take an action to move during your next turn, subtract 5 feet from your total movement.",
    },
    {
        name: 'Skill Focus',
        isCombat: false,
        pageRef: 'PAGE 161',
        shortDesc: 'You are particularly adept at a certain skill.',
        benefit:
            'Choose a skill. You gain a +3 insight bonus to checks involving the chosen skill.',
        special:
            "You can take this feat multiple times. Its effects don't stack. Each time you take this feat, it applies to a new skill.",
    },
    {
        name: 'Skill Synergy',
        isCombat: false,
        pageRef: 'PAGE 161',
        shortDesc: 'You understand how two skills work well together.',
        benefit:
            'Choose two skills. These skills become class skills for you. If one or both were already class skills, you gain a +2 insight bonus to those skill checks instead.',
        special:
            "You can take this feat multiple times. Its effects don't stack. Each time you take it, it applies to two different skills.",
    },
    {
        name: 'Sky Jockey',
        isCombat: false,
        pageRef: 'PAGE 161',
        shortDesc: 'You can get the most out of flying technology.',
        prerequisites: 'Piloting 5 ranks.',
        benefit:
            "When you're using a device to fly (including magic items, but not spells or natural flight), your fly speed increases by 10 feet. If you are operating a flying vehicle, its fly speed increases by 10. When you are in the pilot role of starship combat, your starship's speed increases by 1.",
    },
    {
        name: 'Slippery Shooter (Combat)',
        isCombat: true,
        pageRef: 'PAGE 161',
        shortDesc: 'You leave fewer openings when making a ranged attack.',
        prerequisites: 'Dex 15, base attack bonus +6.',
        benefit:
            'You gain a +3 bonus to your Armor Class against attacks of opportunity you provoke by making a ranged attack.',
    },
    {
        name: 'Small Arm Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc: 'You know how to use small arms.',
        benefit:
            'You gain proficiency in small arms (see Weapon Proficiency on page 243).',
    },
    {
        name: 'Sniper Weapon Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc: 'You know how to use sniper weapons.',
        benefit:
            'You gain proficiency in sniper weapons (see Weapon Proficiency on page 243).',
    },
    {
        name: 'Special Weapon Proficiency (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc: 'You know how to use a special weapon.',
        prerequisites: 'Proficiency in basic melee weapons or small arms.',
        benefit:
            'You gain proficiency in a single special weapon of your choice. If the special weapon you choose is a melee weapon, you must have proficiency in basic melee weapons. If the special weapon you choose is a ranged weapon, you must have proficiency in small arms.',
        special:
            'You can take this feat multiple times. Each time you do, select a different special weapon.',
    },
    {
        name: 'Spell Focus',
        isCombat: false,
        pageRef: 'PAGE 162',
        shortDesc:
            'Through careful study, you make your spells harder to resist.',
        prerequisites: 'Ability to cast spells, character level 3rd.',
        benefit:
            'The DC of spells you cast increases by 1. At 11th level, the DC of your spells instead increases by 2, and at 17th level, the DC of spells you cast increases by 3. This bonus does not apply to spell-like abilities.',
    },
    {
        name: 'Spell Penetration',
        isCombat: false,
        pageRef: 'PAGE 162',
        shortDesc: 'Your spells break through spell resistance more easily.',
        benefit:
            "You gain a +2 bonus to caster level checks to overcome a creature's spell resistance (see page 265).",
    },
    {
        name: 'Spellbane',
        isCombat: false,
        pageRef: 'PAGE 162',
        shortDesc: 'Your mind and body are fortified against magic.',
        prerequisites: 'Unable to cast spells or use spell-like abilities.',
        benefit:
            'You gain a +2 insight bonus to saving throws against spells and spell-like abilities. If you ever gain the ability to cast spells or use spell-like abilities, you lose the benefits of this feat and can replace it with Great Fortitude, Lightning Reflexes, or Iron Will.',
        special:
            'If you ever gain the ability to cast spells or use spell-like abilities, you lose the benefits of this feat and can replace it with Great Fortitude, Lightning Reflexes, or Iron Will.',
    },
    {
        name: 'Spring Attack (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc: 'You can deftly move up to a foe, strike, and withdraw.',
        prerequisites: 'Dex 15, Mobility, base attack bonus +4.',
        benefit:
            'As a full action, you can move up to your speed and make a single melee attack or combat maneuver without provoking any attacks of opportunity from the target of your attack. You can move both before and after the attack, but you must move at least 10 feet before the attack, and the total distance that you move cannot be greater than your speed. You cannot use this ability to move adjacent to a foe that is adjacent to you at the start of your turn. If you have the trick attack class feature, you can take your movement from trick attack at any time during a trick attack of opportunity from the target of your attack.',
        normal: 'You can move only before or after an attack, not both.',
    },
    {
        name: 'Spry Cover (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc:
            'You can use covering fire to make it easier for your ally to move.',
        prerequisites: 'Base attack bonus +1.',
        benefit:
            'Instead of the usual benefits of covering fire, you can use covering fire to grant an ally a +4 bonus to her next Acrobatics check to tumble before the end of your next turn.',
    },
    {
        name: 'Stand Still (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc: 'You can stop foes that try to move past you.',
        benefit:
            "When a foe provokes an attack of opportunity by leaving a square you threaten, you can attempt a melee attack as a reaction against that foe's Kinetic Armor Class + 8. If you're successful, the enemy cannot take any further movement for the rest of its turn.",
    },
    {
        name: 'Step Up (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc: 'You can close the distance when a foe tries to move away.',
        prerequisites: 'Base attack bonus +1.',
        benefit:
            'Whenever an adjacent foe attempts to take a guarded step away from you, you can also take a guarded step as a reaction as long as you end up adjacent to the foe that triggered this ability.',
    },
    {
        name: 'Step Up and Strike (Combat)',
        isCombat: true,
        pageRef: 'PAGE 162',
        shortDesc:
            'When a foe tries to move away, you can follow and make an attack.',
        prerequisites: 'Dex 13, Step Up, base attack bonus +6.',
        benefit:
            'When using the Step Up feat to follow an adjacent foe, you can move up to 10 feet. You can also either make an attack of opportunity against the foe, or wait to see if the foe provokes another attack of opportunity before the end of its turn. This attack of opportunity does not count toward the number of actions you can usually take each round.',
    },
    {
        name: 'Suppressive Fire (Combat)',
        isCombat: true,
        pageRef: 'PAGES 162-163',
        shortDesc:
            'You can use automatic weapons to create a cone of covering or harrying fire.',
        prerequisites: 'Base attack bonus +1, proficiency with heavy weapons.',
        benefit:
            "As a full action, you can use a ranged weapon with the automatic weapon property to provide covering fire or harrying fire in a cone with a range equal to half the weapon's range increment. You must expend 10 charges or rounds of ammunition. Make a single ranged attack roll with a +4 bonus and compare it to the AC of all creatures in the area. Affected targets receive covering/harrying fire.",
    },
    {
        name: 'Strike Back (Combat)',
        isCombat: true,
        pageRef: 'PAGE 163',
        shortDesc:
            'You can strike at foes that attack you using superior reach.',
        prerequisites: 'Base attack bonus +1.',
        benefit:
            "You can ready an action to make a melee attack against a foe that attacks you with a melee weapon, even if that foe isn't within your reach.",
    },
    {
        name: 'Swimming Master',
        isCombat: false,
        pageRef: 'PAGE 163',
        shortDesc: 'You can swim as well as a fish.',
        prerequisites: 'Athletics 5 ranks.',
        benefit: 'You gain a swim speed equal to your land speed.',
    },
    {
        name: 'Technomantic Dabbler',
        isCombat: false,
        pageRef: 'PAGE 163',
        shortDesc: 'You dabble with coding in the language of magic.',
        prerequisites:
            'Intelligence 15, character level 5th, no levels in technomancer.',
        benefit:
            'Choose two 0-level technomancer spells and one 1-level technomancer spell. You can cast the 0-level spells at will and the 1-level spell once per day for every 3 character levels you have. Key ability score is Intelligence. If you later gain levels in technomancer, you lose the benefits and can replace it with Spell Focus or Spell Penetration.',
    },
    {
        name: 'Toughness',
        isCombat: false,
        pageRef: 'PAGE 163',
        shortDesc: 'You have enhanced physical resilience.',
        benefit:
            'For every character level you have (and whenever you gain a new level), you gain 1 Stamina Point. You also gain a +4 bonus to Constitution checks to continue running, hold breath, avoid starvation, etc., and a +4 bonus to Fortitude saves to avoid taking damage from severe hot or cold, thin atmosphere, or sleep deprivation.',
    },
    {
        name: 'Unfriendly Fire (Combat)',
        isCombat: true,
        pageRef: 'PAGE 163',
        shortDesc: 'You can trick foes into firing at an unintended target.',
        prerequisites: 'Bluff 5 ranks.',
        benefit:
            'As a reaction when an attacker makes a ranged attack against you and misses, you can attempt a Bluff check to redirect the attack toward a different adjacent target. The DC is 10 + Sense Motive bonus or 15 + 1-1/2 * CR. On success, the attacker rerolls the attack against the new target.',
    },
    {
        name: 'Veiled Threat',
        isCombat: false,
        pageRef: 'PAGE 163',
        shortDesc:
            'You can be so subtle not even the people you threaten are entirely sure.',
        prerequisites: 'Cha 15, Intimidate 1 rank.',
        benefit:
            'When you successfully use the Intimidate skill to bully a creature, after the duration of its helpful attitude ends, its attitude toward you becomes indifferent rather than hostile.',
    },
    {
        name: 'Versatile Focus (Combat)',
        isCombat: true,
        pageRef: 'PAGE 163',
        shortDesc:
            'Your accuracy applies to all weapons with which you are proficient.',
        prerequisites: 'Weapon Focus (any).',
        benefit:
            'The benefits of Weapon Focus extend to all weapons with which you are proficient.',
    },
    {
        name: 'Versatile Specialization (Combat)',
        isCombat: true,
        pageRef: 'PAGE 163',
        shortDesc:
            "You know how to get full damage value out of weapon types your class doesn't normally use.",
        prerequisites: 'Weapon Specialization, character level 3rd.',
        benefit:
            'You gain weapon specialization in all weapons with which you are proficient that can be selected with Weapon Specialization.',
    },
    {
        name: 'Weapon Focus (Combat)',
        isCombat: true,
        pageRef: 'PAGE 163',
        shortDesc:
            'Increased training in a weapon type makes it easier to hit.',
        prerequisites: 'Proficiency with selected weapon type.',
        benefit:
            'Choose one weapon type. You gain a +1 bonus to attack rolls with that weapon type. If your base attack bonus is at least 3 lower than your character level, you gain a +2 bonus instead.',
    },
    {
        name: 'Weapon Specialization (Combat)',
        isCombat: true,
        pageRef: 'PAGE 163',
        shortDesc:
            "Get full damage out of a weapon type your class doesn't normally use.",
        prerequisites:
            'Character level 3rd, proficiency with selected weapon type.',
        benefit:
            'Choose one weapon type. You gain specialization in that weapon type, adding your character level (or half your level for small arms or operative melee weapons) to damage. You cannot specialize in grenades.',
    },
]
