export interface ClassBuild {
    name: string
    theme: string
    abilityScores: string
    intelligence?: string
    description: string
    options: {
        category: string
        choices: string[]
    }[]
    feats: string[]
    skills: string[]
}

export interface ClassSkill {
    name: string
    attribute: string
}

export interface ClassProgressionRow {
    level: string
    bab: string
    fort: string
    ref: string
    will: string
    features: string
}

export interface ClassDetail {
    id: string
    name: string
    staminaPoints: string
    hitPoints: string
    keyAbilityScore: string
    skillsRanksPerLevel: string
    skillsList: ClassSkill[]
    armorProficiencies: string
    weaponProficiencies: string
    intro: string
    descriptionText: string
    progressionHeaders: string[]
    progressionRows: ClassProgressionRow[]
    majorFeatures: {
        name: string
        level: string
        description: string
    }[]
    builds: ClassBuild[]
}

export const CORE_CLASSES_INTRO = {
    title: 'CLASSES & MECHANICS',
    subtitle: 'CHAPTER IV: CLASSES',
    pageRef: 'PAGE 58-59',
    introText:
        "Your character's class represents her field of expertise, whether she's a battle-hardened soldier or a technomancer bending the laws of physics. Her class grants a number of abilities--these could be the result of formal training, honed talent, or even a direct connection to a god. It also determines statistics such as her Hit Points, Stamina Points, weapon and armor proficiencies, class skills and skill ranks per level, and base attack and saving throw bonuses.",
    coreClassBriefs: [
        {
            name: 'ENVOY',
            brief: 'The envoy uses her personal magnetism and intelligence to help her allies and baffle her enemies, often in the service of negotiation or politics.',
        },
        {
            name: 'MECHANIC',
            brief: 'Adept at building and modifying machinery, the mechanic has either an advanced artificial intelligence or a cutting-edge robot drone as his constant companion.',
        },
        {
            name: 'MYSTIC',
            brief: 'The mystic magically channels the energy connecting all things, often through a focus on the divine or intuitive understanding of biological systems.',
        },
        {
            name: 'OPERATIVE',
            brief: 'The operative has the skills to complete almost any mission requiring stealth and discretion, whether it be simple espionage or messy wet work.',
        },
        {
            name: 'SOLARIAN',
            brief: 'The solarian contemplates and gains power from the life cycles of stars. His techniques allow him to create a weapon or suit of armor from a mote of stellar energy.',
        },
        {
            name: 'SOLDIER',
            brief: 'Thoroughly familiar with weapons of war, the soldier is ready to wreak havoc when force is called for, and specializes in a particular fighting style.',
        },
        {
            name: 'TECHNOMANCER',
            brief: 'The technomancer understands the connections between technology and magic, and exploits them by bending reality to suit her needs.',
        },
    ],
    sections: [
        {
            title: 'CLASS DESCRIPTIONS',
            text: "Your class is the single most important factor in determining your character's abilities--the chassis on which everything else is constructed. At the same time, however, each class has the potential to spawn an infinite number of characters depending on the choices you make, both rules-wise and in terms of your personality and the story you want to tell. An android mystic who acts as a priest of the machine god Triune is going to feel and behave wildly differently in play than a lashunta mystic who uses his psychic abilities as a mind-reading private detective, despite the fact that they share the same class.",
        },
        {
            title: 'OVERVIEW',
            text: "Each class entry begins by describing a stereotypical member of the class and suggesting a number of ways your character might use her abilities during an adventure. You aren't restricted to those actions or personality traits when you play a character of that class, and as noted above, it's possible to create specialized characters of the same class who are effective in very different areas. But if you're new to Starfinder and looking for help deciding how to roleplay a character of a given class, start here.",
        },
        {
            title: 'STAMINA POINTS',
            text: 'At 1st level and whenever you gain a new level, you gain this number of Stamina Points + your Constitution modifier (minimum 0 SP per level) (see page 22). If your Constitution modifier changes later, adjust your Stamina Points for all your levels.',
        },
        {
            title: 'HIT POINTS',
            text: 'At 1st level and whenever you gain a new level, you gain this number of Hit Points. These are added to the Hit Points you gain from your race at 1st level.',
        },
        {
            title: 'KEY ABILITY SCORE',
            text: 'This entry indicates which of the six ability scores is most important for this class--that ability is your key ability score. To be most effective, you should usually make your key ability score your highest ability score. Unless otherwise noted, the saving throw DC for foes to resist your class features (if appropriate) is equal to 10 + half your class level + your key ability score modifier. This entry also notes one or two other ability scores that are important for this class but are not vital.',
        },
        {
            title: 'CLASS SKILLS',
            text: 'This entry notes the number of skill ranks you gain at each level; regardless of any penalties to this quantity, you always gain at least 1 skill rank per level. This entry also lists your class skills, which are those skills a member of your class is usually particularly good at--if you put at least 1 rank in a class skill, you gain a +3 bonus to skill checks with that skill.',
        },
        {
            title: 'ARMOR PROFICIENCY',
            text: 'This entry lists the armor types with which you are proficient (meaning you automatically know how to use them). See Armor Proficiency in Chapter 8: Tactical Rules for more information on how proficiency affects you.',
        },
        {
            title: 'WEAPON PROFICIENCY AND SPECIALIZATION',
            text: "This entry lists the weapon types in which you are proficient. See Weapon Proficiency in Chapter 8: Tactical Rules for more information on how proficiency affects you. When you reach 3rd level in that class, you also gain Weapon Specialization (as per the feat) in those weapons, which allows you to add your class level to your damage rolls with those weapons (see Weapon Specialization on page 163 for more information). Grenades, missiles, and other consumable weapons never add specialization damage, even when you're using weapons like a cyberbow or grenade launcher.",
        },
        {
            title: 'CLASS FEATURES & CATEGORIES',
            text: "Each of your class features is detailed in the remainder of the class description. If a class feature ever requires a calculation or produces a numerical result that would include a fraction, always round down unless otherwise stated. Class features usually fall into one of three categories: extraordinary abilities (Ex) which are nonmagical, spell-like abilities (Sp) which are magical identical to spells and subject to spell resistance, and supernatural abilities (Su) which are magical but not subject to spell resistance but don't function in areas where magic is suppressed.",
        },
        {
            title: 'CLASS TABLES FORMAT',
            text: 'Each class description contains a table that summarizes the various features of the class at each level: Class Level (the level benefits are acquired), Base Attack Bonus (melee and ranged calculation basis), Fort Save Bonus, Ref Save Bonus, Will Save Bonus (base saving throw bonuses applied with respective modifiers), and Class Features (the named features unlocked at that level).',
        },
        {
            title: 'CLASS BUILDS',
            text: "Following the explanation of a class's features are four examples of ways to build the class. These are examples of some of the choices you could make to create a specific kind of character, designed to help you think about different ways of playing: specified Theme, most vital Ability Scores, recommended Progression Choices (Improvisations, Tricks, etc.), recommended Feats, and matching Skills.",
        },
    ],
}

export const ENVOY_DETAILS: ClassDetail = {
    id: 'envoy',
    name: 'Envoy',
    staminaPoints: '6 + Constitution modifier',
    hitPoints: '6',
    keyAbilityScore: 'Charisma',
    skillsRanksPerLevel: '8 + Intelligence modifier',
    skillsList: [
        { name: 'Acrobatics', attribute: 'Dex' },
        { name: 'Athletics', attribute: 'Str' },
        { name: 'Bluff', attribute: 'Cha' },
        { name: 'Computers', attribute: 'Int' },
        { name: 'Culture', attribute: 'Int' },
        { name: 'Diplomacy', attribute: 'Cha' },
        { name: 'Disguise', attribute: 'Cha' },
        { name: 'Engineering', attribute: 'Int' },
        { name: 'Intimidate', attribute: 'Cha' },
        { name: 'Medicine', attribute: 'Int' },
        { name: 'Perception', attribute: 'Wis' },
        { name: 'Piloting', attribute: 'Dex' },
        { name: 'Profession', attribute: 'Cha, Int, or Wis' },
        { name: 'Sense Motive', attribute: 'Wis' },
        { name: 'Sleight of Hand', attribute: 'Dex' },
        { name: 'Stealth', attribute: 'Dex' },
    ],
    armorProficiencies: 'Light armor',
    weaponProficiencies: 'Basic melee weapons, grenades, small arms',
    intro: 'You make your way in the universe with a charming smile, quick wit, and keen sense of self-preservation, and excel at getting others to do what you want.',
    descriptionText:
        "You might be a trickster, hustler, or con artist, or you might serve as an actor, ambassador, or businessperson, paving the way for negotiation through kind words or the occasional dirty trick. You are often the group's strategist, using your quick wit and tactical acumen to push your friends to greater heights. You may also be skilled in diplomacy, serving as the face for a starship crew, talking your way into restricted systems or gaining audiences with local politicians or warlords.",
    progressionHeaders: ['Lvl', 'BAB', 'Fort', 'Ref', 'Will', 'Class Features'],
    progressionRows: [
        {
            level: '1st',
            bab: '+0',
            fort: '+0',
            ref: '+2',
            will: '+2',
            features: 'Envoy improvisation, expertise (1d6), skill expertise',
        },
        {
            level: '2nd',
            bab: '+1',
            fort: '+0',
            ref: '+3',
            will: '+3',
            features: 'Envoy improvisation',
        },
        {
            level: '3rd',
            bab: '+2',
            fort: '+1',
            ref: '+3',
            will: '+3',
            features: 'Expertise talent, weapon specialization',
        },
        {
            level: '4th',
            bab: '+3',
            fort: '+1',
            ref: '+4',
            will: '+4',
            features: 'Envoy improvisation',
        },
        {
            level: '5th',
            bab: '+3',
            fort: '+1',
            ref: '+4',
            will: '+4',
            features: 'Expertise (1d6+1), skill expertise',
        },
        {
            level: '6th',
            bab: '+4',
            fort: '+2',
            ref: '+5',
            will: '+5',
            features: 'Envoy improvisation',
        },
        {
            level: '7th',
            bab: '+5',
            fort: '+2',
            ref: '+5',
            will: '+5',
            features: 'Expertise talent',
        },
        {
            level: '8th',
            bab: '+6',
            fort: '+2',
            ref: '+6',
            will: '+6',
            features: 'Envoy improvisation',
        },
        {
            level: '9th',
            bab: '+6',
            fort: '+3',
            ref: '+6',
            will: '+6',
            features: 'Expertise (1d6+2), skill expertise',
        },
        {
            level: '10th',
            bab: '+7',
            fort: '+3',
            ref: '+7',
            will: '+7',
            features: 'Envoy improvisation',
        },
        {
            level: '11th',
            bab: '+8',
            fort: '+3',
            ref: '+7',
            will: '+7',
            features: 'Expertise talent',
        },
        {
            level: '12th',
            bab: '+9',
            fort: '+4',
            ref: '+8',
            will: '+8',
            features: 'Envoy improvisation',
        },
        {
            level: '13th',
            bab: '+9',
            fort: '+4',
            ref: '+8',
            will: '+8',
            features: 'Expertise (1d8+2), skill expertise',
        },
        {
            level: '14th',
            bab: '+10',
            fort: '+4',
            ref: '+9',
            will: '+9',
            features: 'Envoy improvisation',
        },
        {
            level: '15th',
            bab: '+11',
            fort: '+5',
            ref: '+9',
            will: '+9',
            features: 'Expertise talent',
        },
        {
            level: '16th',
            bab: '+12',
            fort: '+5',
            ref: '+10',
            will: '+10',
            features: 'Envoy improvisation',
        },
        {
            level: '17th',
            bab: '+12',
            fort: '+5',
            ref: '+10',
            will: '+10',
            features: 'Expertise (1d8+3), skill expertise',
        },
        {
            level: '18th',
            bab: '+13',
            fort: '+6',
            ref: '+11',
            will: '+11',
            features: 'Envoy improvisation',
        },
        {
            level: '19th',
            bab: '+14',
            fort: '+6',
            ref: '+11',
            will: '+11',
            features: 'Expertise talent',
        },
        {
            level: '20th',
            bab: '+15',
            fort: '+6',
            ref: '+12',
            will: '+12',
            features: 'Envoy improvisation, expertise (1d8+4), true expertise',
        },
    ],
    majorFeatures: [
        {
            name: 'ENVOY IMPROVISATION',
            level: '1st Level',
            description:
                'As you gain experience, you learn envoy improvisations--little tricks that bolster allies, confound enemies, or change the ebb and flow of battle using guile, inspiration, or luck. You learn your first envoy improvisation at 1st level, and you learn an additional improvisation at 2nd level and every 2 levels thereafter.',
        },
        {
            name: 'EXPERTISE (EX)',
            level: '1st Level',
            description:
                'You are an expert at dealing with challenges that test your skills, be the challenges social or otherwise. At 1st level, when attempting a Sense Motive check, you can roll 1d6 (your expertise die) and add the result of the roll to your check as an insight bonus. You can use this and other expertise abilities as long as you have at least 1 Resolve Point remaining. At 5th level, anytime you roll your expertise die, you gain a +1 bonus to the result. At 9th, 17th, and 20th levels, this bonus increases by 1. At 13th level, you roll 1d8 as your expertise die instead of 1d6. Beginning of 9th level, you can add your expertise die to other selected skills.',
        },
        {
            name: 'SKILL EXPERTISE (EX)',
            level: '1st Level',
            description:
                'At 1st level and every 4 levels thereafter, you can use expertise with one additional class skill. You must have at least 1 rank in a skill to select it, and it must come from the following list: Bluff (Cha), Computers (Int), Culture (Int), Diplomacy (Cha), Disguise (Cha), Engineering (Int), Intimidate (Cha), and Medicine (Int).',
        },
        {
            name: 'EXPERTISE TALENT',
            level: '3rd Level',
            description:
                'At 3rd level and every 4 levels thereafter, you choose an expertise talent, which gives you an extra option when using a skill with which you have expertise. These talents expand your capability with Bluff, Disguise, Computers, Culture, Intimidate, Diplomacy, Medicine, Engineering, or Sense Motive.',
        },
        {
            name: 'WEAPON SPECIALIZATION (EX)',
            level: '3rd Level',
            description:
                'You gain the Weapon Specialization feat as a bonus feat for each weapon type with which this class grants you proficiency (Basic melee, grenades, and small arms).',
        },
        {
            name: 'TRUE EXPERTISE (EX)',
            level: '20th Level',
            description:
                'You gain total mastery over your envoy improvisations. Choose one improvisation you know that has an effect when you spend 1 Resolve Point. As long as you have at least 1 Resolve Point remaining, you can gain that effect without spending the Resolve Point. In addition, when you roll your expertise die, you can add 2d8 rather than 1d8+4 to the result of your skill check.',
        },
    ],
    builds: [
        {
            name: 'Ambassador',
            theme: 'Xenoseeker',
            abilityScores:
                'Charisma (highest), Strength (important for safety in close quarters)',
            description:
                'You represent a particular government in diplomatic matters, even occasionally making contact with new forms of life.',
            options: [
                {
                    category: 'Envoy Improvisations',
                    choices: [
                        'Dispiriting taunt (1st level)',
                        'Universal expression (1st level)',
                        'Quick dispiriting taunt (4th level)',
                        'Draw fire (6th level)',
                    ],
                },
                {
                    category: 'Expertise Talents',
                    choices: ['Cultural savant', 'Rattling presence'],
                },
            ],
            feats: [
                'Weapon Focus (advanced melee weapons)',
                'Weapon Proficiency (advanced melee weapons)',
                'Weapon Specialization (advanced melee weapons)',
            ],
            skills: [
                'Bluff',
                'Culture',
                'Diplomacy',
                'Intimidate',
                'Sense Motive',
            ],
        },
        {
            name: 'Military Officer',
            theme: 'Ace Pilot',
            abilityScores:
                'Dexterity (highest for attacks), Charisma (important for Resolve and buffs)',
            description:
                "You're an expert at commanding troops and getting the most out of your forces on the bridge of a ship and on the battlefield.",
            options: [
                {
                    category: 'Envoy Improvisations',
                    choices: [
                        "Get 'em (1st level)",
                        'Look alive (1st level)',
                        'Quick dispiriting taunt (4th level)',
                        "Improved get 'em (6th level)",
                    ],
                },
                {
                    category: 'Expertise Talents',
                    choices: ['Keen observer', 'Rattling presence'],
                },
            ],
            feats: [
                'Longarm Proficiency',
                'Weapon Focus (longarms)',
                'Weapon Specialization (longarms)',
            ],
            skills: [
                'Acrobatics',
                'Athletics',
                'Intimidate',
                'Piloting',
                'Sense Motive',
            ],
        },
        {
            name: 'Negotiator',
            theme: 'Icon',
            abilityScores:
                'Charisma (highest), Intelligence (next) to know everything about those with whom you are dealing',
            description:
                'You have a head for business and know how to get the best deal in any situation.',
            options: [
                {
                    category: 'Envoy Improvisations',
                    choices: [
                        'Not in the face (1st level)',
                        'Hurry (4th level)',
                        'Clever improvisations (6th level)',
                        'Improved hurry (8th level)',
                    ],
                },
                {
                    category: 'Expertise Talents',
                    choices: ['Cultural savant', 'Slick customer'],
                },
            ],
            feats: [
                'Improved Initiative',
                'Skill Focus (Diplomacy)',
                'Skill Focus (Culture)',
            ],
            skills: [
                'Bluff',
                'Culture',
                'Diplomacy',
                'Profession (Arbiter)',
                'Sense Motive',
            ],
        },
        {
            name: 'Scoundrel',
            theme: 'Outlaw',
            abilityScores:
                'Charisma (highest for resolve and deception), Dexterity (important for survival)',
            description:
                'Though you are a criminal who usually looks out only for yourself, you can be counted on to help your friends in a pinch.',
            options: [
                {
                    category: 'Envoy Improvisations',
                    choices: [
                        'Clever feint (1st level)',
                        'Watch your step (1st level)',
                        'Clever attack (4th level)',
                        'Watch out (4th level)',
                    ],
                },
                {
                    category: 'Expertise Talents',
                    choices: ['Convincing liar', 'Cunning disguise'],
                },
            ],
            feats: ['Improved Feint', 'Greater Feint', 'Skill Focus (Bluff)'],
            skills: [
                'Bluff',
                'Culture',
                'Disguise',
                'Sleight of Hand',
                'Stealth',
            ],
        },
    ],
}

export const ENVOY_IMPROVISATIONS = [
    {
        name: 'Clever Feat (Ex)',
        level: '1st Level',
        tags: ['Sense-dependent'],
        description:
            'As a standard action, you can fake out an enemy within 60 feet, making that enemy open to your attacks. Attempt a Bluff check with the same DC as a check to feint against that enemy. If you succeed, that enemy is flat-footed against your attacks until the end of your next turn. At 6th level, you can spend 1 Resolve Point to treat a failed Bluff check as a success.',
    },
    {
        name: 'Dispiriting Taunt (Ex)',
        level: '1st Level',
        tags: ['Language-dependent', 'Mind-affecting', 'Sense-dependent'],
        description:
            'As a standard action, you can taunt an enemy within 60 feet. Attempt an Intimidate check with the same DC as a check to demoralize that enemy. If you succeed, that enemy is shaken (see page 276) until the end of your next turn. This is an emotion and fear effect. At 6th level, you can spend 1 Resolve Point to treat a failed Intimidate check as a success.',
    },
    {
        name: "Don't Quit (Ex)",
        level: '1st Level',
        tags: ['Mind-affecting', 'Sense-dependent'],
        description:
            'As a standard action, you can signal a single ally within 60 feet. That ally ignores one condition (confused, fascinated, fatigued, shaken, sickened, or staggered) until the start of your next turn. The condition is merely suppressed, and resume at the start of your next turn if not removed. At 6th level, add cowering, dazed, exhausted, frightened, nauseated, panicked, paralyzed, and stunned to the list.',
    },
    {
        name: 'Expanded Attunement (Ex)',
        level: '1st Level',
        tags: [],
        description:
            'You can use beneficial mind-affecting envoy improvisations to aid allies who usually would not be able to gain benefits from mind-affecting effects, such as constructs, robots, and undead.',
    },
    {
        name: "Get 'Em (Ex)",
        level: '1st Level',
        tags: ['Language-dependent', 'Mind-affecting', 'Sense-dependent'],
        description:
            'As a move action, you can choose one enemy within 60 feet. Until the start of your next turn, you and your allies gain a +1 morale bonus to attack rolls made against that enemy. At 6th level, you can spend 1 Resolve Point to grant this bonus to attack rolls and damage rolls against all enemies within 60 feet.',
    },
    {
        name: 'Inspiring Boost (Ex)',
        level: '1st Level',
        tags: ['Language-dependent', 'Mind-affecting', 'Sense-dependent'],
        description:
            'As a standard action, you can signal an ally within 30 feet who has taken damage. That ally regains a number of Stamina Points equal to twice your envoy level + your Charisma modifier; at 15th level, this increases to three times your envoy level + your Charisma modifier. Once an ally has benefited from your inspiring boost, they cannot benefit from it again until they take a 10-minute rest to recover Stamina Points. At 6th level, you can spend 1 Resolve Point to add your envoy level to the Stamina Points regained.',
    },
    {
        name: 'Look Alive (Ex)',
        level: '1st Level',
        tags: ['Mind-affecting'],
        description:
            'When you spend a Resolve Point to regain Stamina Points after a 10-minute rest, all allies who stay within 60 feet of you throughout the rest gain a +2 morale bonus to Perception and initiative checks for the next hour or until the next 10-minute rest, whichever comes first.',
    },
    {
        name: 'Not in the Face (Ex)',
        level: '1st Level',
        tags: ['Sense-dependent'],
        description:
            'As a move action, you can choose one enemy within 60 feet. That enemy must succeed at a Will save or take a -4 penalty to all attacks it makes against you until the start of your next turn. At 6th level, you can spend 1 Resolve Point to make the enemy take the penalty with no saving throw allowed.',
    },
    {
        name: 'Universal Expression (Ex)',
        level: '1st Level',
        tags: [],
        description:
            'When using a language-dependent improvisation that affects an enemy, you can use the improvisation against that enemy even if the two of you do not share a language.',
    },
    {
        name: 'Watch Your Step (Ex)',
        level: '1st Level',
        tags: ['Language-dependent', 'Mind-affecting', 'Sense-dependent'],
        description:
            'When an ally within 60 feet must succeed at a Reflex save to avoid a harmful effect, as a reaction before your ally attempts the saving throw, you can grant the ally a +2 bonus to that saving throw. At 6th level, you can spend 1 Resolve Point to have the ally roll twice on the saving throw and take the better result.',
    },
    {
        name: 'Clever Attack (Ex)',
        level: '4th Level',
        tags: [],
        description:
            'You can make an attack that throws your enemy off-balance. As a standard action, you can make a single attack against a target within 60 feet and gain the benefits of clever feint. Apply the effects of clever feint before resolving your attack. You must have the clever feint envoy improvisation to choose this.',
    },
    {
        name: 'Duck Under (Ex)',
        level: '4th Level',
        tags: [],
        description:
            "You can duck under a foe's melee attack, causing it to overextend and move into a position more favorable to you. You must take the total defense action (see page 247). If, before the start of your next turn, a foe misses you with a melee attack, as a reaction you can attempt a reposition combat maneuver with a +8 bonus against that foe.",
    },
    {
        name: 'Focus (Ex)',
        level: '4th Level',
        tags: ['Mind-affecting', 'Sense-dependent'],
        description:
            'As a standard action, you can encourage a single ally within 60 feet to focus on the danger at hand. If that ally is flat-footed or off-target, you end that condition. If circumstances would cause the ally to immediately become flat-footed or off-target again, you instead suppress that condition for 1 round.',
    },
    {
        name: 'Hurry (Ex)',
        level: '4th Level',
        tags: ['Mind-affecting', 'Sense-dependent'],
        description:
            'As a standard action, you can grant a single move action to an ally within 60 feet. The ally can use that move action during her next turn to take a guarded step, move up to her speed, or draw/sheathe a weapon. A character can use no more than one extra action from hurry in a single round.',
    },
    {
        name: 'Quick Dispiriting Taunt (Ex)',
        level: '4th Level',
        tags: [],
        description:
            'You can use dispiriting taunt as a move action instead of a standard action. You must have the dispiriting taunt envoy improvisation to choose this.',
    },
    {
        name: 'Quick Inspiring Boost (Ex)',
        level: '4th Level',
        tags: [],
        description:
            'You can use inspiring boost as a move action instead of a standard action, though when you do so, the number of Stamina Points your ally recovers is reduced by your envoy level. You must have the inspiring boost envoy improvisation to choose this.',
    },
    {
        name: 'Long-Range Improvisation (Ex)',
        level: '4th Level',
        tags: [],
        description:
            'Double the range of your improvisations with ranges of at least 30 feet.',
    },
    {
        name: 'Watch Out (Ex)',
        level: '4th Level',
        tags: ['Language-dependent', 'Mind-affecting', 'Sense-dependent'],
        description:
            'As a reaction, when an enemy makes a ranged attack against an ally within 60 feet of you, you can warn that ally of the danger. You must spend your reaction when the enemy declares the attack but before it makes the attack roll. Your ally can spend a reaction to gain a +4 bonus to AC against the triggering attack. Once resolved, the ally falls prone. At 8th level, spend 1 Resolve Point to prevent the ally from falling prone.',
    },
    {
        name: 'Clever Improvisations (Ex)',
        level: '6th Level',
        tags: [],
        description:
            'The first time you would spend Resolve Points on one of your envoy improvisations, reduce the cost by 1 Resolve Point (minimum 0). This ability refreshes whenever you take a 10-minute rest to recover Stamina Points.',
    },
    {
        name: 'Draw Fire (Ex)',
        level: '6th Level',
        tags: ['Sense-dependent'],
        description:
            "As a standard action, you can spend 1 Resolve Point to make all enemies within 100 feet take a -4 penalty to all ranged attacks they make that don't target you until the end of your next turn. This penalty remains even if you and an enemy move more than 100 feet away.",
    },
    {
        name: 'Heads Up (Ex)',
        level: '6th Level',
        tags: ['Language-dependent', 'Sense-dependent'],
        description:
            'When you succeed at a Perception check, as a reaction, you can signal a single ally within 60 feet. That ally can act as if he had also succeeded at the Perception check with the same result.',
    },
    {
        name: "Improved Get 'Em (Ex)",
        level: '6th Level',
        tags: [],
        description:
            "Your morale bonus from get 'em increases to +2. As a standard action, you can make a single attack against a target within 60 feet and gain the benefits of get 'em. Spend 1 Resolve Point to gain the benefits against all enemies within 60 feet. You must have the get 'em envoy improvisation to choose this.",
    },
    {
        name: 'Desperate Defense (Ex)',
        level: '8th Level',
        tags: [],
        description:
            'As a move action, you can cause one ally adjacent to you to not be considered helpless (see page 276) for the purpose of actions that can be used only against helpless creatures (such as a coup de grace). This effect ends if the creature ceases to be adjacent to you or at the beginning of your next turn, whichever comes first.',
    },
    {
        name: 'Expert Attack (Ex)',
        level: '8th Level',
        tags: [],
        description:
            'As a move action, you can spend 2 Resolve Points to add your bonus from expertise to your next attack roll before the end of your turn.',
    },
    {
        name: 'Hidden Agenda (Ex)',
        level: '8th Level',
        tags: [],
        description:
            "You're an expert at veiling your true thoughts and goals. Whenever a creature attempts a Sense Motive check to detect a deception of yours, the creature must roll twice and take the worse of the two results. When you attempt a saving throw against an effect or ability that would read your thoughts or reveal your motives, you can roll twice and take the better of the two results.",
    },
    {
        name: 'Improved Hurry (Ex)',
        level: '8th Level',
        tags: [],
        description:
            'You can use the hurry envoy improvisation as a move action instead of a standard action. At 12th level, you can spend 1 Resolve Point to grant a standard action instead of a move action.',
    },
    {
        name: 'Situational Awareness (Ex)',
        level: '8th Level',
        tags: [],
        description:
            'If you ready an action, once before the trigger you selected occurs, you can spend 1 Resolve Point to change both the trigger and the action you have ready. You must ready an action that takes the same kind of action as your originally readied action.',
    },
    {
        name: 'Sustained Determination (Ex)',
        level: '8th Level',
        tags: ['Language-dependent', 'Mind-affecting', 'Sense-dependent'],
        description:
            'As a move action, you can spend 2 Resolve Points to grant an ally within 60 feet 1 Resolve Point that he can spend to empower one of his abilities, even if he has spent all of his own Resolve Points. The ally must spend the Resolve Point before your next turn or it is lost.',
    },
]

export const EXPERTISE_TALENTS = [
    {
        name: 'Additional Skill Expertise',
        skill: 'General',
        description:
            'Choose another skill in which you have at least 1 rank from the class skill list to apply expertise. You can choose this talent up to three times.',
    },
    {
        name: 'Altered Bearing (Ex)',
        skill: 'Disguise',
        description:
            'You can quickly adjust your posture, stride, your demeanor, and the way your clothes and gear fit, causing casual observers to fail to recognize your true appearance. Spend a move action to make Disguise check.',
    },
    {
        name: 'Analyst (Ex)',
        skill: 'Sense Motive',
        description:
            "Learn to carefully consider your own assumptions, making it much less likely you assign false motives to other creatures. When using Sense Motive to detect deception or discern a secret message, as long as your expertise die roll is not a 1, you don't think a truthful statement contains deceptions.",
    },
    {
        name: 'Cautious Expertise (Ex)',
        skill: 'Any',
        description:
            'Choose a skill you have selected with the skill expertise class feature. When you take 20 with this skill, you can roll your expertise die twice and take the better result.',
    },
    {
        name: 'Convincing Liar (Ex)',
        skill: 'Bluff',
        description:
            "When you attempt a Bluff check, you can choose not to roll your expertise die until later. After you determine what the check's result would be, you can choose to either roll your expertise die and add the result to the total or forgo the expertise die and reroll the check. At 9th level, you can spend 1 Resolve Point to reroll the check and add the result of your expertise die.",
    },
    {
        name: 'Cultural Savant (Ex)',
        skill: 'Culture',
        description:
            "As long as you have enough time, you can take 20 on Culture checks to recall knowledge, even if you don't have access to a computer terminal or other means of research.",
    },
    {
        name: 'Cunning Disguise (Ex)',
        skill: 'Disguise',
        description:
            'When you attempt an initial Disguise check, you can forgo rolling your expertise die. Instead, the first time a creature would pierce your disguise with a Perception check, treat its result as if it had rolled a natural 1 on its Perception check. At 9th level, this also applies against the second creature.',
    },
    {
        name: 'Engineering Adept (Ex)',
        skill: 'Engineering',
        description:
            'When you attempt an Engineering check to disable or repair a device, you can forgo rolling your expertise die to instead halve the time it takes to make the attempt.',
    },
    {
        name: 'Expert Forger (Ex)',
        skill: 'Computers',
        description:
            'You have a database of electronic seals and predesigned templates that allow you forge an official document in a matter of moments. Forgo your expertise die to attempt the check as a full action.',
    },
    {
        name: 'Fast Hack (Ex)',
        skill: 'Computers',
        description:
            'When you attempt a Computers check to hack into a computer system, you can forgo rolling your expertise die to instead halve the time it takes to make the attempt (to a minimum of 1 round). At 9th level, you can also negate a single countermeasure protecting that computer system.',
    },
    {
        name: 'Inspired Medic (Ex)',
        skill: 'Medicine',
        description:
            'When you attempt a Medicine check, you can choose not to roll your expertise die until later. Reroll or add expertise. At 9th level, spend 1 Resolve Point to reroll check and add expertise.',
    },
    {
        name: 'Keen Observer (Ex)',
        skill: 'Sense Motive',
        description:
            'Whenever you interact with a creature under a mental effect for at least 1 minute, the GM attempts an automatic secret Sense Motive check for you without your expertise die. On success, you learn about the mental effect.',
    },
    {
        name: 'Menacing Gaze (Ex)',
        skill: 'Intimidate',
        description:
            'When you attempt an Intimidate check to demoralize foes, you can forgo your expertise die to attempt to briefly demoralize a small group as a full action. You attempt an Intimidate check against foes within 60 feet, no two of which can be more than 20 feet apart.',
    },
    {
        name: 'Rattling Presence (Ex)',
        skill: 'Intimidate',
        description:
            'When you attempt an Intimidate check to demoralize an opponent, you can forgo rolling your expertise die to automatically increase the duration of the shaken condition by 1 round on a successful check. At 9th level, this increases the duration by 2 rounds.',
    },
    {
        name: 'Skilled Linguist (Ex)',
        skill: 'Culture',
        description:
            'You can speak and read a number of bonus languages equal to your ranks in Culture. Additionally, when you attempt a Culture check to decipher writing, you can forgo your expertise die to attempt the check as a full action.',
    },
    {
        name: 'Slick Customer (Ex)',
        skill: 'Diplomacy',
        description:
            'When you attempt a Diplomacy check, you can choose not to roll your expertise die until later to either roll your expertise die or forgo and reroll check. At 9th level, spend 1 Resolve Point to reroll and add result.',
    },
    {
        name: 'Student of Technology (Ex)',
        skill: 'Engineering',
        description:
            'As long as you have the time to do so, you can take 20 on Engineering checks to identify creatures and technology, even if you do not have access to a computer terminal or other means of research.',
    },
    {
        name: 'Surgeon (Ex)',
        skill: 'Medicine',
        description:
            'You can use Medicine to treat deadly wounds on a patient once each day in addition to the normal allowances for medical equipment. Because performing this level of medicine is difficult, the DC increases by 5 and the skill check takes 1 hour.',
    },
    {
        name: 'Well Informed (Ex)',
        skill: 'Diplomacy',
        description:
            'You keep yourself as up to date as possible about the events and major figures of any region you are in. Once you have been in a settlement for 24 hours, forgo expertise check to gather info as a swift action.',
    },
]

export const MECHANIC_DETAILS: ClassDetail = {
    id: 'mechanic',
    name: 'Mechanic',
    staminaPoints: '6 + Constitution modifier',
    hitPoints: '6',
    keyAbilityScore: 'Intelligence',
    skillsRanksPerLevel: '4 + Intelligence modifier',
    skillsList: [
        { name: 'Athletics', attribute: 'Str' },
        { name: 'Computers', attribute: 'Int' },
        { name: 'Engineering', attribute: 'Int' },
        { name: 'Medicine', attribute: 'Int' },
        { name: 'Perception', attribute: 'Wis' },
        { name: 'Physical Science', attribute: 'Int' },
        { name: 'Piloting', attribute: 'Dex' },
        { name: 'Profession', attribute: 'Cha, Int, or Wis' },
    ],
    armorProficiencies: 'Light armor',
    weaponProficiencies: 'Basic melee weapons, grenades, small arms',
    intro: 'You are a master of machines, from advanced supercomputers to simple magnetic engines.',
    descriptionText:
        'Understanding how these devices work gives you insight into the world around you, allowing you to make the most of your gear, circumvent hardened defenses, and even take over remote systems. Your programming will also give you the ability to create a powerful ally, in the form of either an implanted artificial intelligence (exocortex) or a robotic drone.',
    progressionHeaders: ['Lvl', 'BAB', 'Fort', 'Ref', 'Will', 'Class Features'],
    progressionRows: [
        {
            level: '1st',
            bab: '+0',
            fort: '+2',
            ref: '+2',
            will: '+0',
            features: 'Artificial intelligence, bypass +1, custom rig',
        },
        {
            level: '2nd',
            bab: '+1',
            fort: '+3',
            ref: '+3',
            will: '+0',
            features: 'Mechanic trick',
        },
        {
            level: '3rd',
            bab: '+2',
            fort: '+3',
            ref: '+3',
            will: '+1',
            features: 'Overload, weapon specialization',
        },
        {
            level: '4th',
            bab: '+3',
            fort: '+4',
            ref: '+4',
            will: '+1',
            features: 'Mechanic trick',
        },
        {
            level: '5th',
            bab: '+3',
            fort: '+4',
            ref: '+4',
            will: '+1',
            features: 'Bypass +2, remote hack',
        },
        {
            level: '6th',
            bab: '+4',
            fort: '+5',
            ref: '+5',
            will: '+2',
            features: 'Mechanic trick',
        },
        {
            level: '7th',
            bab: '+5',
            fort: '+5',
            ref: '+5',
            will: '+2',
            features: 'Expert rig, miracle worker 1/day',
        },
        {
            level: '8th',
            bab: '+6',
            fort: '+6',
            ref: '+6',
            will: '+2',
            features: 'Mechanic trick',
        },
        {
            level: '9th',
            bab: '+6',
            fort: '+6',
            ref: '+6',
            will: '+3',
            features: 'Bypass +3, override',
        },
        {
            level: '10th',
            bab: '+7',
            fort: '+7',
            ref: '+7',
            will: '+3',
            features: 'Mechanic trick',
        },
        {
            level: '11th',
            bab: '+8',
            fort: '+7',
            ref: '+7',
            will: '+3',
            features: 'Coordinated assault +1, miracle worker 2/day',
        },
        {
            level: '12th',
            bab: '+9',
            fort: '+8',
            ref: '+8',
            will: '+4',
            features: 'Mechanic trick',
        },
        {
            level: '13th',
            bab: '+9',
            fort: '+8',
            ref: '+8',
            will: '+4',
            features: 'Advanced rig, bypass +4',
        },
        {
            level: '14th',
            bab: '+10',
            fort: '+9',
            ref: '+9',
            will: '+4',
            features: 'Mechanic trick',
        },
        {
            level: '15th',
            bab: '+11',
            fort: '+9',
            ref: '+9',
            will: '+5',
            features: 'Miracle worker 3/day',
        },
        {
            level: '16th',
            bab: '+12',
            fort: '+10',
            ref: '+10',
            will: '+5',
            features: 'Mechanic trick',
        },
        {
            level: '17th',
            bab: '+12',
            fort: '+10',
            ref: '+10',
            will: '+5',
            features: 'Bypass +5, control net, coordinated assault +2',
        },
        {
            level: '18th',
            bab: '+13',
            fort: '+11',
            ref: '+11',
            will: '+6',
            features: 'Mechanic trick',
        },
        {
            level: '19th',
            bab: '+14',
            fort: '+11',
            ref: '+11',
            will: '+6',
            features:
                'Ghost in the machine, miracle worker 4/day, superior rig',
        },
        {
            level: '20th',
            bab: '+15',
            fort: '+12',
            ref: '+12',
            will: '+6',
            features: 'Bypass +6, mechanic trick, tech master',
        },
    ],
    majorFeatures: [
        {
            name: 'ARTIFICIAL INTELLIGENCE (EX)',
            level: '1st Level',
            description:
                'You construct an artificial intelligence (or AI), a sophisticated program of self-motivated code that you can access for help in a variety of endeavors. Your AI can take one of two forms: a drone or an exocortex. You must pick one of these forms upon taking your first level of mechanic, and once this choice is made, it cannot be changed.',
        },
        {
            name: 'BYPASS (EX)',
            level: '1st Level',
            description:
                'You are skilled at getting inside computer systems and electronic devices. You gain a +1 insight bonus to Computers and Engineering skill checks. At 5th level, every 4 levels thereafter, and at 20th level, this bonus increases by 1.',
        },
        {
            name: 'CUSTOM RIG (EX)',
            level: '1st Level',
            description:
                'You have created a customized toolkit you can use to hack systems and items. Your custom rig can be configured as an upgrade slot on armor, installed as a cybernetic augmentation in your brain or arm, or configured as a handheld device. It allows you to bypass the need for standard tools on Computers or Engineering checks.',
        },
        {
            name: 'MECHANIC TRICK',
            level: '2nd Level',
            description:
                'As you gain experience, you learn tricks that allow you to perform wonders of engineering, aid in electronic infiltrations, and optimize gear. You learn your first trick at 2nd level and an additional trick every 2 levels thereafter.',
        },
        {
            name: 'OVERLOAD (EX)',
            level: '3rd Level',
            description:
                'As a standard action, you can cause a short in an electronic device within 20 feet, making the device nonfunctional for 1 round. Works on electronically locked doors, safe locks, and powered weapons.',
        },
        {
            name: 'REMOTE HACK (EX)',
            level: '5th Level',
            description:
                'You can use your custom rig to attempt Computers and Engineering checks at a range of 20 feet. At 7th level and every 2 levels thereafter, this range increases by 10 feet.',
        },
        {
            name: 'EXPERT RIG (EX)',
            level: '7th Level',
            description:
                'Your custom rig has improved. Whenever you use your custom rig to successfully hack into a computer, you can also disable one countermeasure installed in the system (except firewalls). It also acts as any engineering specialty kit of item level 6th or lower and has an audio/video recorder.',
        },
        {
            name: 'MIRACLE WORKER (EX)',
            level: '7th Level',
            description:
                "As a move action, you can repair damage to a starship's systems or modify a suit of armor or weapon to function more efficiently. You can use this ability once per day, plus one additional time per day for every 4 mechanic levels you have beyond 7th.",
        },
        {
            name: 'OVERRIDE (EX)',
            level: '9th Level',
            description:
                'Your overload class feature now affects androids, drones, robots, and creatures with the technological subtype. If the target fails its Will saving throw, it is dazed for 1 round.',
        },
        {
            name: 'COORDINATED ASSAULT (EX)',
            level: '11th Level',
            description:
                'If you have a drone, whenever both you and your drone make attacks against the same target, you each receive a +1 circumstance bonus to your attack rolls. If you have an exocortex, you and your exocortex both receive a +1 circumstance bonus when attempting to hack a system.',
        },
    ],
    builds: [
        {
            name: 'Combat Technician',
            theme: 'Mercenary',
            abilityScores:
                'Dexterity (highest for attacks), Intelligence (for tricks and skills)',
            description:
                'No target is too large or armored for you and your drone to take down.',
            options: [
                {
                    category: 'Artificial Intelligence',
                    choices: ['Combat drone'],
                },
                {
                    category: 'Mechanic Tricks',
                    choices: [
                        'Energy shield (2nd level)',
                        'Resistant energy (8th level)',
                        'Boost shield (8th level)',
                        'Improved resistant energy (14th level)',
                    ],
                },
                {
                    category: 'Drone Mods',
                    choices: [
                        'Extra ammo (1st level)',
                        'Energy shield (11th level)',
                    ],
                },
            ],
            feats: [
                'Weapon Focus (longarms)',
                'Weapon Proficiency (longarms)',
                'Weapon Specialization (longarms)',
            ],
            skills: [
                'Computers',
                'Engineering',
                'Medicine',
                'Perception',
                'Piloting',
            ],
        },
        {
            name: 'Enhanced Commando',
            theme: 'Bounty Hunter',
            abilityScores:
                'Dexterity (highest for attacks), Intelligence (for Resolve Points)',
            description:
                'You have augmented your body and mind to turn yourself into a fighting machine.',
            options: [
                { category: 'Artificial Intelligence', choices: ['Exocortex'] },
                {
                    category: 'Mechanic Tricks',
                    choices: [
                        'Overcharge (2nd level)',
                        'Overclocking (2nd level)',
                        'Hyperclocking (8th level)',
                        'Improved overcharge (8th level)',
                        'Superior overcharge (14th level)',
                        'Ultraclocking (14th level)',
                    ],
                },
            ],
            feats: [
                'Improved Initiative',
                'Toughness',
                'Weapon Focus (longarms)',
            ],
            skills: ['Athletics', 'Engineering', 'Perception'],
        },
        {
            name: 'Saboteur',
            theme: 'Outlaw',
            abilityScores:
                'Intelligence (highest for skills and DCs), Dexterity (increases AC)',
            description:
                'You use stealth and technical skills to take down unjust institutions.',
            options: [
                {
                    category: 'Artificial Intelligence',
                    choices: ['Stealth drone'],
                },
                {
                    category: 'Mechanic Tricks',
                    choices: [
                        'Hack directory (2nd level)',
                        'Ghost intrusion (8th level)',
                        'Saboteur (14th level)',
                    ],
                },
                {
                    category: 'Drone Mods',
                    choices: [
                        'Camera (1st level)',
                        'Invisibility field (11th level)',
                    ],
                },
            ],
            feats: [
                'Skill Focus (Computers)',
                'Skill Focus (Engineering)',
                'Skill Synergy (Sleight of Hand and Stealth)',
            ],
            skills: ['Computers', 'Physical Science'],
        },
        {
            name: 'Starship Engineer',
            theme: 'Spacefarer',
            abilityScores:
                'Intelligence (highest for hacking), Dexterity (highly useful for piloting)',
            description:
                'You know your starship like no one else and seem able to push the vessel beyond its limits.',
            options: [
                { category: 'Artificial Intelligence', choices: ['Exocortex'] },
                {
                    category: 'Mechanic Tricks',
                    choices: [
                        'Quick patch (2nd level)',
                        'Quick repair (2nd level)',
                        "Engineer's eye (8th level)",
                        'Mod tinkerer (14th level)',
                    ],
                },
            ],
            feats: [
                'Grenade Proficiency',
                'Technomantic Dabbler',
                'Weapon Focus (longarms)',
            ],
            skills: [
                'Computers',
                'Engineering',
                'Perception',
                'Physical Science',
                'Piloting',
            ],
        },
    ],
}

export const MECHANIC_TRICKS = [
    {
        level: '2nd Level',
        name: 'Distracting Hack (Ex)',
        description:
            'You can hack a computer within 30 feet of a foe to distract that foe, such as with a sudden noise or an image. This functions as a feint action except that it uses your Computers skill instead of Bluff, so you can apply the benefits of Improved Feint and Greater Feint if you have them.',
    },
    {
        level: '2nd Level',
        name: 'Energy Shield (Ex)',
        description:
            'As a standard action, you can use your custom rig to activate an energy shield around yourself. This shield provides with a number of temporary Hit Points equal to your Intelligence modifier plus your mechanic level. The shield remains active for 1 minute per mechanic level or until all of its temporary Hit Points are depleted. Spend 1 Resolve Point to activate again without resting.',
    },
    {
        level: '2nd Level',
        name: 'Hack Directory (Ex)',
        description:
            'Whenever you attempt to hack a system and fail the check, you immediately become aware of any countermeasures that were activated due to your failure. You can then select one of these countermeasures and attempt another Computers check with the same DC; on success you prevent it from activating.',
    },
    {
        level: '2nd Level',
        name: 'Neural Shunt (Ex)',
        description:
            'Once per day, as a reaction when you fail a saving throw against a mind-affecting effect, you can shunt that effect into your exocortex instead. When you do so, you lose the Skill Focus feat granted by your exocortex and cannot use any exocortex abilities for the normal duration of that effect.',
    },
    {
        level: '2nd Level',
        name: 'Nightvision Processor (Ex)',
        description:
            'Your visual data processor allows you to see better in conditions of poor lighting, granting you low-light vision and darkvision to a range of 60 feet. You must have the visual data processor mechanic trick first.',
    },
    {
        level: '2nd Level',
        name: 'Overcharge (Ex)',
        description:
            'As a standard action, you can use your custom rig to overcharge and attack with a ranged energy weapon or a melee weapon with the powered special property. If you hit, you deal 1d6 additional damage of the same type. This attack uses three times as many charges.',
    },
    {
        level: '2nd Level',
        name: 'Overclocking (Ex)',
        description:
            'You have augmented the performance of your AI for maximum response timing. You gain a +2 insight bonus to initiative checks, and either you (if you have an exocortex) or your drone (if you have a drone) gains a +2 insight bonus to Reflex saves.',
    },
    {
        level: '2nd Level',
        name: 'Overload Weapon (Ex)',
        description:
            "As a full action or as a move action by spending 1 Resolve Point, you can cause a powered weapon in your possession to explode. You can use the weapon as if it were a grenade with a range increment of 10 feet. It deals the weapon's normal damage type.",
    },
    {
        level: '2nd Level',
        name: 'Portable Power (Ex)',
        description:
            'You can use your custom rig to supply limited power for up to 1 minute to a computer or starship system that lacks power. Once used, you cannot do so again on that system for 24 hours.',
    },
    {
        level: '2nd Level',
        name: 'Quick Patch (Ex)',
        description:
            'When you attempt to patch a system on a starship, you reduce the number of actions required to do so by one. This does not reduce the time needed to patch a glitching system, but you can patch two systems with one action.',
    },
    {
        level: '2nd Level',
        name: 'Quick Repair (Ex)',
        description:
            'When you attempt to repair an item, you can do so in half the time normally required (to a minimum of a full action).',
    },
    {
        level: '2nd Level',
        name: 'Repair Drone (Ex)',
        description:
            'When you spend 10 minutes to repair your drone, you repair 25% of its maximum Hit Points instead of 10%. You must have a drone to learn this trick.',
    },
    {
        level: '2nd Level',
        name: 'Visual Data Processor (Ex)',
        description:
            'You notice even the smallest shifts in movement, temperature, and vibration, gaining the insight bonus from your bypass class feature to Perception skill checks.',
    },
    {
        level: '8th Level',
        name: 'Boost Shield (Ex)',
        description:
            'Your energy shield grants you a number of temporary Hit Points equal to your Intelligence modifier + double your mechanic level. You can spend 1 Resolve Point to use it again without having to regain Stamina Points first.',
    },
    {
        level: '8th Level',
        name: 'Drone Meld (Ex)',
        description:
            "As a full action while in contact with your drone, you can reconfigure it into a mechanical drone suit (or a backpack-like apparatus for Tiny hover drones) that you can wear. You gain the drone's flight system, reactive camouflage, or reductive plating.",
    },
    {
        level: '8th Level',
        name: "Engineer's Eye (Ex)",
        description:
            'When you are within 10 feet of a trapped or malfunctioning machine or computer, you receive a free Computers, Engineering, or Perception check to notice the trap or defect, whether or not you are actively looking.',
    },
    {
        level: '8th Level',
        name: 'Ghost Intrusion (Ex)',
        description:
            'Whenever you use the Computers skill to access a system and you fail to overcome its defenses by 4 or less, you do not trigger any countermeasures and there is no log of your attempt.',
    },
    {
        level: '8th Level',
        name: 'Holographic Projector (Ex)',
        description:
            'Your custom rig can project holographic images as a standard action as often as you like, as per the 2nd-level holographic image spell, with a range of 120 feet and speech capabilities.',
    },
    {
        level: '8th Level',
        name: 'Hyperclocking (Ex)',
        description:
            'You further improve the response time of your AI. You or your drone gains +1 insight bonus to AC, and when you fail a Reflex saving throw you can spend 1 Resolve Point to reroll and take the higher result.',
    },
    {
        level: '8th Level',
        name: 'Improved Overcharge (Ex)',
        description:
            'The additional damage of the overcharge mechanic trick increases to 2d6.',
    },
    {
        level: '8th Level',
        name: 'Invisibility Bypass Processor (Ex)',
        description:
            'Your visual data processor now allows you to see invisible creatures as per the see invisibility spell. You must have the visual data processor trick first.',
    },
    {
        level: '8th Level',
        name: 'Resistant Energy (Ex)',
        description:
            'Even when your energy shield is inactive, the ambient energy protects you. Choose acid, cold, electricity, fire, or sonic. You gain resistance 5 against that type.',
    },
    {
        level: '8th Level',
        name: 'Scoutbot (Ex)',
        description:
            'Spend 10 minutes and 1 Resolve Point to create a Scoutbot (Small technological construct) that acts as a remote sensor. It has a land speed of 30 feet, climbs, and streams visual data back to your rig.',
    },
    {
        level: '14th Level',
        name: 'Extra Mod (Ex)',
        description:
            'Your drone or exocortex gains an additional basic mod. You can rebuild this extra mod when you gain a mechanic level.',
    },
    {
        level: '14th Level',
        name: 'Improved Resistant Energy (Ex)',
        description:
            'Choose an additional energy type from resistant energy. You gain resistance 15 against both this and your original energy type.',
    },
    {
        level: '14th Level',
        name: 'Invisibility-Hampering Projector (Ex)',
        description:
            "As a move action, use your custom rig's holographic projector to project a holographic image in a direct overlay over an invisible creature within 120 feet, negating its invisibility.",
    },
    {
        level: '14th Level',
        name: 'Mod Tinkerer (Ex)',
        description:
            "You can spend 24 hours of uninterrupted work to exchange all of your drone or exocortex mods at any time, even if you haven't gained a level.",
    },
    {
        level: '14th Level',
        name: 'Saboteur (Ex)',
        description:
            'Whenever you use the Engineering skill to sabotage or disable a device, you can roll twice and take the better result. It takes half the normal time (minimum of 1 move action).',
    },
    {
        level: 'Special',
        name: 'Superior Overcharge (Ex)',
        description:
            'The additional damage of the overcharge trick increases to 4d6. You can take this multiple times, and each time after the first, the damage increases by 1d6 (max 7d6).',
    },
    {
        level: 'Special',
        name: 'Ultraclocking (Ex)',
        description:
            'If you have a drone/exocortex, you can grant the effects of haste to it for 1 minute as a move action. Once used, you cannot do so again until you take a 10-minute rest.',
    },
]

export interface DroneChassis {
    name: string
    size: string
    speed: string
    ac: string
    goodSave: string
    poorSaves: string
    abilityScores: string
    abilityIncreases: string
    bonusSkillUnit?: string
    initialMods: string
}

export const DRONE_CHASSIS_LIST: DroneChassis[] = [
    {
        name: 'Combat Drone',
        size: 'Medium',
        speed: '30 feet',
        ac: 'EAC 10, KAC 13',
        goodSave: 'Fortitude',
        poorSaves: 'Reflex, Will',
        abilityScores: 'Str 14, Dex 12, Con --, Int 6, Wis 10, Cha 6',
        abilityIncreases: 'Strength, Dexterity',
        initialMods:
            'reductive plating, weapon mount or melee weapon arm (up to 2 in any combination), weapon proficiency',
    },
    {
        name: 'Hover Drone',
        size: 'Tiny',
        speed: '30 feet, fly 30 feet (average)',
        ac: 'EAC 11, KAC 11',
        goodSave: 'Reflex',
        poorSaves: 'Fortitude, Will',
        abilityScores: 'Str 6, Dex 16, Con --, Int 6, Wis 8, Cha 6',
        abilityIncreases: 'Dexterity, Wisdom',
        bonusSkillUnit:
            'Acrobatics (class skill, ranks equal to mechanic level)',
        initialMods: 'flight system (x2, included in its speed), weapon mount',
    },
    {
        name: 'Stealth Drone',
        size: 'Small',
        speed: '40 feet, climb 20 feet',
        ac: 'EAC 10, KAC 12',
        goodSave: 'Reflex',
        poorSaves: 'Fortitude, Will',
        abilityScores: 'Str 12, Dex 14, Con --, Int 6, Wis 10, Cha 6',
        abilityIncreases: 'Dexterity, Wisdom',
        bonusSkillUnit: 'Stealth (class skill, ranks equal to mechanic level)',
        initialMods: 'climbing claws, reactive camouflage, weapon mount',
    },
]

export interface DroneStatRow {
    level: string
    hp: string
    bab: string
    ac: string
    goodSave: string
    poorSave: string
    ability: string
    feats: string
    mods: string
    special: string
}

export const DRONE_STATS_TABLE: DroneStatRow[] = [
    {
        level: '1st',
        hp: '10',
        bab: '+1',
        ac: '+0',
        goodSave: '+2',
        poorSave: '+0',
        ability: '--',
        feats: '1',
        mods: '1',
        special: 'Basic mods, limited AI, master control, skill unit',
    },
    {
        level: '2nd',
        hp: '20',
        bab: '+2',
        ac: '+1',
        goodSave: '+3',
        poorSave: '+0',
        ability: '--',
        feats: '1',
        mods: '1',
        special: '--',
    },
    {
        level: '3rd',
        hp: '30',
        bab: '+3',
        ac: '+2',
        goodSave: '+3',
        poorSave: '+1',
        ability: '--',
        feats: '2',
        mods: '2',
        special: '--',
    },
    {
        level: '4th',
        hp: '40',
        bab: '+3',
        ac: '+3',
        goodSave: '+3',
        poorSave: '+1',
        ability: '+1',
        feats: '2',
        mods: '2',
        special: '--',
    },
    {
        level: '5th',
        hp: '50',
        bab: '+4',
        ac: '+4',
        goodSave: '+4',
        poorSave: '+1',
        ability: '--',
        feats: '2',
        mods: '3',
        special: '--',
    },
    {
        level: '6th',
        hp: '60',
        bab: '+4',
        ac: '+5',
        goodSave: '+4',
        poorSave: '+1',
        ability: '--',
        feats: '3',
        mods: '3',
        special: '--',
    },
    {
        level: '7th',
        hp: '70',
        bab: '+6',
        ac: '+6',
        goodSave: '+5',
        poorSave: '+2',
        ability: '+1',
        feats: '3',
        mods: '4',
        special: 'Expert AI',
    },
    {
        level: '8th',
        hp: '80',
        bab: '+6',
        ac: '+7',
        goodSave: '+5',
        poorSave: '+2',
        ability: '--',
        feats: '3',
        mods: '4',
        special: '--',
    },
    {
        level: '9th',
        hp: '90',
        bab: '+7',
        ac: '+8',
        goodSave: '+5',
        poorSave: '+2',
        ability: '--',
        feats: '4',
        mods: '5',
        special: '--',
    },
    {
        level: '10th',
        hp: '100',
        bab: '+8',
        ac: '+9',
        goodSave: '+6',
        poorSave: '+2',
        ability: '+1',
        feats: '4',
        mods: '5',
        special: 'Upgraded power core',
    },
    {
        level: '11th',
        hp: '110',
        bab: '+9',
        ac: '+9',
        goodSave: '+6',
        poorSave: '+3',
        ability: '--',
        feats: '5',
        mods: '6',
        special: 'Advanced mods',
    },
    {
        level: '12th',
        hp: '120',
        bab: '+9',
        ac: '+10',
        goodSave: '+6',
        poorSave: '+3',
        ability: '--',
        feats: '5',
        mods: '6',
        special: '--',
    },
    {
        level: '13th',
        hp: '130',
        bab: '+10',
        ac: '+11',
        goodSave: '+7',
        poorSave: '+3',
        ability: '+1',
        feats: '5',
        mods: '7',
        special: '--',
    },
    {
        level: '14th',
        hp: '140',
        bab: '+11',
        ac: '+12',
        goodSave: '+7',
        poorSave: '+3',
        ability: '--',
        feats: '6',
        mods: '7',
        special: '--',
    },
    {
        level: '15th',
        hp: '150',
        bab: '+12',
        ac: '+13',
        goodSave: '+8',
        poorSave: '+4',
        ability: '--',
        feats: '6',
        mods: '8',
        special: '--',
    },
    {
        level: '16th',
        hp: '160',
        bab: '+12',
        ac: '+14',
        goodSave: '+8',
        poorSave: '+4',
        ability: '+1',
        feats: '6',
        mods: '8',
        special: '--',
    },
    {
        level: '17th',
        hp: '170',
        bab: '+13',
        ac: '+15',
        goodSave: '+8',
        poorSave: '+4',
        ability: '--',
        feats: '7',
        mods: '9',
        special: '--',
    },
    {
        level: '18th',
        hp: '190',
        bab: '+14',
        ac: '+16',
        goodSave: '+9',
        poorSave: '+4',
        ability: '--',
        feats: '7',
        mods: '9',
        special: '--',
    },
    {
        level: '19th',
        hp: '210',
        bab: '+15',
        ac: '+17',
        goodSave: '+9',
        poorSave: '+5',
        ability: '+1',
        feats: '8',
        mods: '10',
        special: '--',
    },
    {
        level: '20th',
        hp: '230',
        bab: '+15',
        ac: '+18',
        goodSave: '+9',
        poorSave: '+5',
        ability: '--',
        feats: '8',
        mods: '10',
        special: 'True AI',
    },
]

export const DRONE_SPECIAL_ABILITIES_DETAILS = [
    {
        name: 'Basic Mods (1st Level)',
        description:
            'You can choose any of the mods on the basic mod list whenever your drone gains a new mod.',
    },
    {
        name: 'Limited AI (Ex) (1st Level)',
        description:
            "Each round on your turn, after you have acted, your drone can take either a move action or a standard action to attack (your drone doesn't make a separate initiative roll). You must be able to issue simple commands to your drone.",
    },
    {
        name: 'Master Control (Ex) (1st Level)',
        description:
            'As a move action, you can directly control your drone, allowing the drone to take both a move action and any standard action this turn (one from your control, and one from its limited AI).',
    },
    {
        name: 'Skill Unit (Ex) (1st Level)',
        description:
            'Choose Acrobatics, Athletics, Computers, Engineering, Perception, or Stealth. This is a class skill for your drone, gaining ranks equal to your mechanic level. It can be used when not under direct control.',
    },
    {
        name: 'Expert AI (Ex) (7th Level)',
        description:
            "Your drone's AI has grown more sophisticated. Each round on your turn, the drone can take a move action, take a standard action to attack, or make a full attack (which takes a -6 penalty to full attacks instead of normal -4 penalty).",
    },
    {
        name: 'Upgraded Power Core (Ex) (10th Level)',
        description:
            'Your drone gains a pool of Resolve Points equal to 1 per 2 levels (minimum 1). Your drone can spend 1 Resolve Point to make a full attack without requiring your direct control, regaining RP on rest.',
    },
    {
        name: 'Advanced Mods (11th Level)',
        description:
            'Choose mods from the advanced mod list whenever your drone gains a new mod. Your drone must have at least 5 basic mods first.',
    },
    {
        name: 'True AI (Ex) (20th Level)',
        description:
            "Your drone's AI can act with complete autonomy. Each round on your turn, your drone can take a full suite of actions (a full action or else a move action, standard action, and swift action) without requiring direct control.",
    },
]

export const DRONE_FEATS_LIST = [
    'Blind-Fight',
    'Cleave',
    'Deadly Aim',
    'Far Shot',
    'Great Cleave',
    'Great Fortitude',
    'Improved Combat Maneuver',
    'Improved Critical',
    'Iron Will',
    'Jet Dash',
    'Kip Up',
    'Lightning Reflexes',
    'Lunge',
    'Mobility',
    'Multi-Weapon Fighting',
    'Nimble Moves',
    'Opening Volley',
    'Penetrating Attack',
    'Shot on the Run',
    'Skill Focus',
    'Skill Synergy',
    'Slippery Shooter',
    'Spring Attack',
    'Strike Back',
    'Suppressive Fire',
    'Versatile Focus',
    'Versatile Specialization',
    'Weapon Focus',
    'Weapon Specialization',
]

export const DRONE_MODS = {
    basic: [
        {
            name: 'Armor Slot (Ex)',
            description:
                'Your drone gains an armor upgrade slot. You can select this mod up to four times, each time adding an additional slot.',
        },
        {
            name: 'Camera (Ex)',
            description:
                'Your drone has a camera you can see through as long as your drone is within range. It has ordinary sight and can record up to 1 hour of footage which can be downloaded using your rig.',
        },
        {
            name: 'Cargo Rack (Ex)',
            description:
                "Your drone is outfitted with cargo space. The drone's Strength score counts as 4 higher for the purpose of determining bulk capacity.",
        },
        {
            name: 'Climbing Claws (Ex)',
            description:
                'Your drone gains a climb speed equal to half its land speed. Only applied to combat and stealth drones.',
        },
        {
            name: 'Enhanced Armor (Ex)',
            description:
                'Your drone gains a +2 bonus to its AC. At 11th level, you can choose this mod a second time as an advanced mod.',
        },
        {
            name: 'Enhanced Senses (Ex)',
            description:
                'Your drone gains low-light vision, darkvision to 60 feet, and a +2 insight bonus to Perception skill checks. Senses transfer to camera if installed.',
        },
        {
            name: 'Extra Ammo (Ex)',
            description:
                "One of your drone's weapon mounts can hold two additional batteries, magazines, or other types of ammunition.",
        },
        {
            name: 'Hardened AI (Ex)',
            description:
                "Your drone's AI is secured against outside influence. Any attempt to hack your drone takes a -4 penalty, and drone receives a +4 insight bonus to saves against spells that dictate actions.",
        },
        {
            name: 'Hydrojets (Ex)',
            description:
                'Your drone is equipped with miniature marine jet engines, granting a swim speed equal to half its land speed. Applied to combat and stealth drones only.',
        },
        {
            name: 'Jump Jets (Ex)',
            description:
                'Your drone is equipped with powerful miniature jets. Use these jets to jump up to 30 feet as a move action. If hover drone, increases fly speed by 30 feet for 1 round (cools down 1 minute).',
        },
        {
            name: 'Manipulator Arms (Ex)',
            description:
                'Your drone is equipped with two robotic arms with simple hands. They can perform most manual functions like opening doors, typing, or tools manipulation, but attacks take a -4 penalty.',
        },
        {
            name: 'Melee Weapon Arm (Ex)',
            description:
                'Drone is equipped with a robotic arm to which you can affix a basic melee weapon, allowing the drone to strike. Swapping weapons takes 1 hour.',
        },
        {
            name: 'Resistance (Ex)',
            description:
                'Gains energy resistance to a choice of acid, cold, electricity, fire, or sonic equal to your mechanic level (max 10). Can select multiple times for different types.',
        },
        {
            name: 'Riding Saddle (Ex)',
            description:
                'Your drone is equipped with a seat and programming to carry a rider of at least one size smaller, acting as a combat-trained mount.',
        },
        {
            name: 'Skill Subroutines (Ex)',
            description:
                'Choose another skill. The drone gains ranks in that skill equal to your level. Its Intelligence score also increases by 2. Select up to twice.',
        },
        {
            name: "Smugger's Compartment (Ex)",
            description:
                'A secret slot that holds a single light bulk item. Perception check DC 15 + mechanic level to find.',
        },
        {
            name: 'Speed (Ex)',
            description: "Your drone's land speed increases by 10 feet.",
        },
        {
            name: 'Tool Arm (Ex)',
            description:
                'Affix one technological item from Chapter 7. Drone can use item although cannot use tools that require untrained skills.',
        },
        {
            name: 'Weapon Mount (Ex)',
            description:
                'Affix a small arm or another one-handed ranged weapon. Handled automatically on reload. Can select multiple times for separate mounts.',
        },
        {
            name: 'Weapon Proficiency (Ex)',
            description:
                'Gains a proficiency or combat feat (Small Arm, Longarm, Heavy Weapon, etc.) as a bonus feat. Select multiple times.',
        },
    ],
    advanced: [
        {
            name: 'Echolocators (Ex) [11th Level]',
            description:
                'Uses basic echolocation to notice unseen foes, granting the drone the blind-sense (sound) ability to 60 feet.',
        },
        {
            name: 'Energy Shield (Ex) [11th Level]',
            description:
                'Drone gains an energy shield with temporary HP equal to your mechanic level. Spend 1 RP to restore.',
        },
        {
            name: 'Excavator (Ex) [11th Level]',
            description:
                'Gains a burrow speed equal to half its land speed. Can burrow through clay, dirt, earth, sand without leaving a hole behind.',
        },
        {
            name: 'Flight System (Ex) [11th Level]',
            description:
                'Gains a fly speed equal to half its land speed with average maneuverability for 10 minutes per day. Hover drones increase fly speed to full land speed.',
        },
        {
            name: 'Greater Resistance (Ex) [11th Level]',
            description:
                'Choose one energy type for which the drone already has resistance. Resistance value increases by 5.',
        },
        {
            name: 'Invisibility Field (Ex) [11th Level]',
            description:
                'Once per day as a standard action, turn invisible for 10 minutes. Spend 2 RP to activate again.',
        },
        {
            name: 'Medical Subroutine (Ex) [11th Level]',
            description:
                'Equipped with first aid capabilities. Administers first aid automatically if you are reduced to 0 HP. Recovers HP equal to mechanic level, costs drone 2 RP.',
        },
        {
            name: 'Reactive Camouflage (Ex) [11th Level]',
            description:
                'Equipped with thin color-changing skin coating. Gains +10 bonus to Stealth checks when stationary.',
        },
        {
            name: 'Reductive Plating (Ex) [11th Level]',
            description:
                'Gains damage reduction 1/-. Increases to DR 2/- at 7th level and +1 every 3 levels thereafter.',
        },
        {
            name: 'Shock Wave (Ex) [11th Level]',
            description:
                'When drone falls below 10 HP, immediately shut down and unleash a shock wave dealing 1d6 electricity damage per level to everything within 10 feet.',
        },
    ],
}

export const EXOCORTEX_ABILITIES = [
    {
        name: 'Combat Tracking (Ex)',
        level: '1st Level',
        description:
            'Your exocortex provides you with enhanced combat ability, granting you proficiency with heavy armor and longarms. At 3rd level, you gain weapon specialization with longarms as a bonus feat. As a move action in combat, designate a foe to track. Add a circumstance bonus to your attack rolls equal to your class level minus your base attack bonus as telemetry target acquisition.',
    },
    {
        name: 'Memory Module (Ex)',
        level: '1st Level',
        description:
            "You can use your exocortex's memory module to enhance your knowledge. Once per day, as a reaction, you can reroll a failed skill check. Every time you gain a mechanic level, you can rebuild your memory slot, replacing the Skill Focus feat granted by your exocortex.",
    },
    {
        name: 'Wireless Hack (Ex)',
        level: '5th Level',
        description:
            'Instead of combat tracking, access another computer system within 20 feet using your exocortex. This counts as a standard action for Computers skill checks, casting wireless search sweeps.',
    },
    {
        name: 'Exocortex Mods (Ex)',
        level: '7th Level',
        description:
            'Apply one drone basic mod to yourself (e.g. enhanced senses, armor slot, jump jets, resistance). Expand selections when level increases.',
    },
    {
        name: 'Twin Tracking (Ex)',
        level: '10th Level',
        description:
            'Designate and track up to two targets simultaneously with your exocortex.',
    },
    {
        name: 'Multitasking (Ex)',
        level: '15th Level',
        description:
            "Designate and track up to three targets simultaneously. Additionally, the range of your exocortex's wireless hack increases to 40 feet.",
    },
    {
        name: 'Quad Tracking (Ex)',
        level: '20th Level',
        description:
            'Designate and track up to four targets simultaneously. Hacking a nearby computer does not count against your tracking limits.',
    },
]
