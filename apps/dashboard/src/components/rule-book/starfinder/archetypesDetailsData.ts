/**
 * Starfinder Core Rulebook Archetypes Database (Pages 126-129)
 * Full textual, systemic descriptions and complete class alternate features
 */

export interface AlternateClassReplaceRow {
    className: string
    levelTrigger: string
    replacesText: string
}

export const ARCHETYPE_CORE_RULES = {
    title: 'Archetypes Overview',
    pageRef: 'PAGE 126',
    intro: 'An archetype is a themed set of alternate class features that alters your core character class. While a soldier or technomancer is already versatile, archetypes customize their training to represent specific factions, fighting disciplines, or mystical paths. Each archetype represents a specialization that can theoretically be applied to any character class.',
    gainingArchetype:
        'You can gain an archetype when you achieve a new class level in an eligible class matching the earliest level trigger of that archetype. When you acquire an archetype, it replaces specific class features normally granted by your parent class at later levels. You must decide whether to take an archetype when you first gain your first level, or when you reach the level of the first replaced class feature.',
    alternateClassFeatures:
        'An archetype grants alternate class features that replace or alter normal class features. These replacements always occur at predefined levels: 2nd, 4th, 6th, 9th, 12th, and 18th. If your class does not grant a features at a specified archetype level, or if you have already replaced it, you cannot select that archetype.',
}

export const ALTERED_CLASS_FEATURES_ALL: AlternateClassReplaceRow[] = [
    {
        className: 'Envoy',
        levelTrigger: '2nd, 4th, 6th, 12th, and 18th Levels',
        replacesText:
            'You do not gain an Envoy Improvisation. At each of these levels, the alternate class feature granted by the archetype replaces the standard envoy improvisation normally gained at that level.',
    },
    {
        className: 'Envoy',
        levelTrigger: '9th Level',
        replacesText:
            'You do not gain the Skill Expertise with an additional skill feature normally granted at 9th level.',
    },
    {
        className: 'Mechanic',
        levelTrigger: '2nd, 4th, 6th, 12th, and 18th Levels',
        replacesText:
            "You do not gain a Mechanic Trick. The archetype's corresponding alternate class feature replaces the standard mechanic trick normally gained at these levels.",
    },
    {
        className: 'Mechanic',
        levelTrigger: '9th Level',
        replacesText:
            'You do not gain the Override class feature at 9th level. Instead, you gain it at 10th level. If you already have override from another source, your GM may provide a secondary hacking modifier.',
    },
    {
        className: 'Mystic',
        levelTrigger: '2nd Level',
        replacesText:
            'For the highest level of mystic spell you can cast, reduce your total number of spells known by 1. This remains reduced until you level up further, meaning you have slightly less magical versatility.',
    },
    {
        className: 'Mystic',
        levelTrigger: '4th Level',
        replacesText:
            'You do not gain access to the highest-level connection spell normally added to your spell list at 4th level. You still gain other spells known normally.',
    },
    {
        className: 'Mystic',
        levelTrigger: '6th Level',
        replacesText:
            "You do not gain access to the connection power normally granted at 6th level. Your connection's other progression paths are unaffected.",
    },
    {
        className: 'Mystic',
        levelTrigger: '9th Level',
        replacesText:
            'You either do not gain the Healing Touch class feature normally gained at 9th level, or you must forfeit a standard character feat at this level. You make this choice when acquiring your 9th level.',
    },
    {
        className: 'Mystic',
        levelTrigger: '12th Level',
        replacesText:
            'At 11th level and again at 14th level, you do not gain the normal increase to your Channel Skill bonus. Your bonus remains static until subsequent levels resolve.',
    },
    {
        className: 'Mystic',
        levelTrigger: '18th Level',
        replacesText:
            'You do not gain access to the highest-level connection power normally granted at 18th level.',
    },
    {
        className: 'Operative',
        levelTrigger: '2nd, 4th, 6th, 12th, and 18th Levels',
        replacesText:
            "You do not gain an Operative Exploit. The archetype's alternate class feature replaces the standard exploit normally gained at each of these levels.",
    },
    {
        className: 'Operative',
        levelTrigger: '9th Level',
        replacesText:
            'The amount of bonus precision damage you deal with your Trick Attack class feature is reduced by 1d8 lower than normal at all subsequent levels.',
    },
    {
        className: 'Solarian',
        levelTrigger: '2nd, 4th, 6th, 12th, and 18th Levels',
        replacesText:
            "You do not gain a Stellar Revelation. The archetype's alternate class feature replaces the standard stellar revelation normally gained at each of these levels.",
    },
    {
        className: 'Solarian',
        levelTrigger: '9th Level',
        replacesText:
            'You do not gain the Zenith Revelations class feature at 9th level. Instead, you gain it later at 10th level, delaying your cosmic pinnacle techniques of solar flare or black hole expansions.',
    },
    {
        className: 'Soldier',
        levelTrigger: '2nd, 4th, 6th, 12th, and 18th Levels',
        replacesText:
            "You do not gain a Bonus Combat Feat. The archetype's alternate class feature replaces the standard soldier combat feat slot normally gained at each of these levels.",
    },
    {
        className: 'Soldier',
        levelTrigger: '9th Level',
        replacesText:
            'You do not gain the Secondary Fighting Style or Secondary Style Technique class features at 9th level. Instead, you gain both of these features later at 10th level.',
    },
    {
        className: 'Technomancer',
        levelTrigger: '2nd Level',
        replacesText:
            'You do not gain the Magic Hack class feature normally gained at 2nd level. Instead, you gain it later at 5th level, delaying your ability to manipulate spell-hacks.',
    },
    {
        className: 'Technomancer',
        levelTrigger: '4th Level',
        replacesText:
            'Reduce the number of technomancer spells you know by 1 for the highest level of spell you can cast. For example, at 5th level, this means you only know two 2nd-level spells instead of three.',
    },
    {
        className: 'Technomancer',
        levelTrigger: '6th Level',
        replacesText:
            'You do not receive the Cache Capacitor class feature at 6th level. Instead, you must wait until 8th level, where you can choose to gain it in place of a standard Magic Hack.',
    },
    {
        className: 'Technomancer',
        levelTrigger: '9th Level',
        replacesText:
            'Your Techlore ability does not increase at 9th level. It instead increases to +3 at 11th level, and you do not receive the Magic Hack normally gained at 11th level.',
    },
    {
        className: 'Technomancer',
        levelTrigger: '12th and 18th Levels',
        replacesText:
            'You do not gain an additional Cache Capacitor slot nor any additional spells loaded into your existing cache sockets.',
    },
]

export const PHRENIC_ADEPT_ARCHETYPE = {
    name: 'Phrenic Adept',
    pageRef: 'PAGE 128',
    description:
        'While many mystics and technomancers are trained in scientific psychic traditions or mystic rites, the phrenic adept has an innate mental connection that lets them unlock telepathic powers and raw psychic offenses without relying on traditional spellcasting apparatus.',
    alternateFeatures: [
        {
            level: '2nd Level',
            name: 'Phrenic Awakening (Su)',
            text: 'You gain limited telepathy, as per the lashunta racial trait. This allows you to communicate mentally with any creature within 30 feet that shares a language with you. If you already have limited telepathy, its range increases by 30 feet instead, or you can choose to communicate with creatures that do not share a language but have an Intelligence score of 3 or higher.',
        },
        {
            level: '4th Level',
            name: 'Phrenic Defense (Ex)',
            text: 'Your psychic training gives you additional defense against intrusive mental attacks. You gain a +2 bonus on saving throws against mind-affecting effects and spells. If you fail a saving throw against a mind-affecting effect, you can spend 1 Resolve Point to immediately attempt the save again as an immediate action.',
        },
        {
            level: '6th Level',
            name: 'Phrenic Senses (Sp)',
            text: 'You gain the power to sense psychic resonance and active minds. By spending 1 Resolve Point as a standard action, you can activate your phrenic senses for 10 minutes. This grants you blindsight (mental) with a range of 60 feet, letting you detect the location of any thinking creatures within range, regardless of stealth, darkness, or invisibility.',
        },
        {
            level: '9th Level',
            name: 'Lesser Phrenic Power (Sp)',
            text: 'Your psychic abilities duplicate the effects of supernatural spells. Once per day, you can cast one of the following spells as a spell-like ability, using your character level as your caster level: charm monster, clairaudience/clairvoyance, or psychokinetic strangulation. The DC is 10 + 1/2 character level + Key Ability modifier.',
        },
        {
            level: '12th Level',
            name: 'Phrenic Power (Ex)',
            text: 'Your psychic duplicate powers grow to duplicate higher-level magical effects. Once per day, you can duplicate one of the following spells: confusion, mind probe, or telepathic bond. In addition, you can spend 1 Resolve Point to cast a Lesser Phrenic Power spell-like ability a second time in a single day.',
        },
        {
            level: '18th Level',
            name: 'Greater Phrenic Power (Su)',
            text: 'You achieve psychic mastery. Once per day, you can duplicate one of the following powerful spells: Mass Synesthesia, Psychic Crush, or Thought Shield. Furthermore, you can burn 2 Resolve Points to make any of your Phrenic Adept spell-like abilities incredibly hard to resist, increasing the saving throw DC by +2.',
        },
    ],
}

export const STARFINDER_FORERUNNER_ARCHETYPE = {
    name: 'Starfinder Forerunner',
    pageRef: 'PAGE 129',
    description:
        'Members of the Starfinder Society spend a considerable amount of time, credits, and effort exploring unknown stellar grids. The Starfinder Forerunner is an expert scout who excels at pathfinding, patching broken technology, and keeping their expedition team safe in extremely hostile stellar systems.',
    alternateFeatures: [
        {
            level: '2nd Level',
            name: 'Trained for Trouble (Ex)',
            text: 'You gain Culture and Survival as class skills. If either is already a class skill for you, you instead gain a permanent +2 insight bonus on checks with that skill. You also learn one additional language of your choice, representing your study of planetary exploration records.',
        },
        {
            level: '4th Level',
            name: 'Ready for Anything (Ex)',
            text: 'As an advance scout, you have trained yourself to react in a split second. You gain a +2 bonus on initiative checks. In addition, during a surprise round, you can act even if you would normally be surprised, though you are restricted to taking a single swift or move action rather than a standard action.',
        },
        {
            level: '6th Level',
            name: 'Field Fix (Ex)',
            text: "You've spent enough time in strange lands, far from known civilization, to learn to patch up technology and vehicles--and even yourself--using whatever is at hand. Once per day, you can spend 10 minutes to repair a damaged technological item, vehicle, or starship subsystem without tools, restoring a number of Hit Points equal to double your level. You can also craft standard medicine or simple armor patches out of scrap.",
        },
    ],
}
