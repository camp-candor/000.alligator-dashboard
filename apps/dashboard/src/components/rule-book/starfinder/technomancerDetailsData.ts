export interface MagicHack {
    name: string
    level: string
    type: string
    description: string
}

export interface TechnomancerProgressionRow {
    level: string
    bab: string
    fort: string
    ref: string
    will: string
    features: string
    spellsPerDay: string[] // 1st, 2nd, 3rd, 4th, 5th, 6th
}

export interface BonusSpellsRow {
    intScore: string
    spells: string[] // 0, 1st, 2nd, 3rd, 4th, 5th, 6th
}

export interface SpellsKnownRow {
    level: string
    spells: string[] // 0, 1st, 2nd, 3rd, 4th, 5th, 6th
}

export interface TechnomancerBuild {
    name: string
    theme: string
    bio: string
    abilityScores: string
    hacks: string[]
    feats: string[]
    skills: string[]
}

export const TECHNOMANCER_INTRO = {
    title: 'TECHNOMANCER',
    subtitle: 'CHAPTER IV: CLASSES',
    pageRef: 'PAGE 118',
    introText:
        'To the uninitiated, magic and technology are completely unrelated, but you know there are more correlations between the two than most suspect. Magic and technology are just tools, and when combined into one discipline, called technomancy, they can be far more powerful than one or the other on its own. You utilize tech to empower, harness, and manipulate magic, and you wield magic to augment, control, and modify technology. You are an expert at hacking the underlying structure of the universe itself, bending the laws of science and nature to your will. Your technomancy--which is gained from scientific study and experimentation--manipulates the physical world, weaves illusions, allows you to peer through time and space, and if necessary, can blast a foe into atoms.',
    staminaPoints: '5 + Constitution modifier',
    hitPoints: '5 HP',
    keyAbilityScore: {
        title: 'KEY ABILITY SCORE',
        text: 'Your Intelligence determines your spellcasting ability, the saving throw DCs of your spells, and the number of bonus spells you can cast per day, so Intelligence is your key ability score. Also, a high Dexterity score can help you fire your weapons more accurately and dodge incoming attacks.',
    },
    classSkills: {
        title: 'CLASS SKILLS',
        ranksText: 'SKILL RANKS PER LEVEL\n4 + INTELLIGENCE MODIFIER',
        skillsList: [
            { name: 'Computers', attribute: 'Int' },
            { name: 'Engineering', attribute: 'Int' },
            { name: 'Life Science', attribute: 'Int' },
            { name: 'Mysticism', attribute: 'Wis' },
            { name: 'Physical Science', attribute: 'Int' },
            { name: 'Piloting', attribute: 'Dex' },
            { name: 'Profession', attribute: 'Cha, Int, or Wis' },
            { name: 'Sleight of Hand', attribute: 'Dex' },
        ],
    },
    proficiencies: {
        title: 'PROFICIENCIES',
        armor: {
            label: 'ARMOR PROFICIENCY',
            text: 'Light armor',
        },
        weapon: {
            label: 'WEAPON PROFICIENCY',
            text: 'Basic melee weapons, small arms',
        },
    },
}

export const TECHNOMANCER_PROGRESSION_ROWS: TechnomancerProgressionRow[] = [
    {
        level: '1st',
        bab: '+0',
        fort: '+0',
        ref: '+0',
        will: '+2',
        features: 'Spell cache',
        spellsPerDay: ['2', '--', '--', '--', '--', '--'],
    },
    {
        level: '2nd',
        bab: '+1',
        fort: '+0',
        ref: '+0',
        will: '+3',
        features: 'Magic hack',
        spellsPerDay: ['2', '--', '--', '--', '--', '--'],
    },
    {
        level: '3rd',
        bab: '+2',
        fort: '+1',
        ref: '+1',
        will: '+3',
        features: 'Spell Focus, techlore +1, weapon specialization',
        spellsPerDay: ['3', '--', '--', '--', '--', '--'],
    },
    {
        level: '4th',
        bab: '+3',
        fort: '+1',
        ref: '+1',
        will: '+4',
        features: '--',
        spellsPerDay: ['3', '2', '--', '--', '--', '--'],
    },
    {
        level: '5th',
        bab: '+3',
        fort: '+1',
        ref: '+1',
        will: '+4',
        features: 'Magic hack',
        spellsPerDay: ['4', '2', '--', '--', '--', '--'],
    },
    {
        level: '6th',
        bab: '+4',
        fort: '+2',
        ref: '+2',
        will: '+5',
        features: 'Cache capacitor 1, techlore +2',
        spellsPerDay: ['4', '3', '--', '--', '--', '--'],
    },
    {
        level: '7th',
        bab: '+5',
        fort: '+2',
        ref: '+2',
        will: '+5',
        features: '--',
        spellsPerDay: ['4', '3', '2', '--', '--', '--'],
    },
    {
        level: '8th',
        bab: '+6',
        fort: '+2',
        ref: '+2',
        will: '+6',
        features: 'Magic hack',
        spellsPerDay: ['4', '4', '2', '--', '--', '--'],
    },
    {
        level: '9th',
        bab: '+6',
        fort: '+3',
        ref: '+3',
        will: '+6',
        features: 'Techlore +3',
        spellsPerDay: ['5', '4', '3', '--', '--', '--'],
    },
    {
        level: '10th',
        bab: '+7',
        fort: '+3',
        ref: '+3',
        will: '+7',
        features: '--',
        spellsPerDay: ['5', '3', '3', '2', '--', '--'],
    }, // Wait, let's look at 10th-level row in Image 3: 5, 4, 3, 2, --, --. Let's make sure it matches: yes, "5", "4", "3", "2"
    {
        level: '10th',
        bab: '+7',
        fort: '+3',
        ref: '+3',
        will: '+7',
        features: '--',
        spellsPerDay: ['5', '4', '3', '2', '--', '--'],
    },
    {
        level: '11th',
        bab: '+8',
        fort: '+3',
        ref: '+3',
        will: '+7',
        features: 'Magic hack',
        spellsPerDay: ['5', '4', '4', '2', '--', '--'],
    },
    {
        level: '12th',
        bab: '+9',
        fort: '+4',
        ref: '+4',
        will: '+8',
        features: 'Cache capacitor 2, techlore +4',
        spellsPerDay: ['5', '5', '4', '3', '--', '--'],
    },
    {
        level: '13th',
        bab: '+9',
        fort: '+4',
        ref: '+4',
        will: '+8',
        features: '--',
        spellsPerDay: ['5', '5', '4', '3', '2', '--'],
    },
    {
        level: '14th',
        bab: '+10',
        fort: '+4',
        ref: '+4',
        will: '+9',
        features: 'Magic hack',
        spellsPerDay: ['5', '5', '4', '4', '2', '--'],
    },
    {
        level: '15th',
        bab: '+11',
        fort: '+5',
        ref: '+5',
        will: '+9',
        features: 'Techlore +5',
        spellsPerDay: ['5', '5', '5', '4', '3', '--'],
    },
    {
        level: '16th',
        bab: '+12',
        fort: '+5',
        ref: '+5',
        will: '+10',
        features: '--',
        spellsPerDay: ['5', '5', '5', '4', '3', '2'],
    },
    {
        level: '17th',
        bab: '+12',
        fort: '+5',
        ref: '+5',
        will: '+10',
        features: 'Magic hack',
        spellsPerDay: ['5', '5', '5', '4', '4', '2'],
    },
    {
        level: '18th',
        bab: '+13',
        fort: '+6',
        ref: '+6',
        will: '+11',
        features: 'Cache capacitor 3, techlore +6',
        spellsPerDay: ['5', '5', '5', '5', '4', '3'],
    },
    {
        level: '19th',
        bab: '+14',
        fort: '+6',
        ref: '+6',
        will: '+11',
        features: 'Resolve attunement',
        spellsPerDay: ['5', '5', '5', '5', '5', '4'],
    },
    {
        level: '20th',
        bab: '+15',
        fort: '+6',
        ref: '+6',
        will: '+12',
        features: 'Fuse spells, magic hack',
        spellsPerDay: ['5', '5', '5', '5', '5', '5'],
    },
]

// Clean duplicate 10th row
TECHNOMANCER_PROGRESSION_ROWS.splice(9, 1) // Remove the redundant row index

export const BONUS_SPELLS_ROWS: BonusSpellsRow[] = [
    { intScore: '1-11', spells: ['--', '--', '--', '--', '--', '--', '--'] },
    { intScore: '12-13', spells: ['--', '1', '--', '--', '--', '--', '--'] },
    { intScore: '14-15', spells: ['--', '1', '1', '--', '--', '--', '--'] },
    { intScore: '16-17', spells: ['--', '1', '1', '1', '--', '--', '--'] },
    { intScore: '18-19', spells: ['--', '1', '1', '1', '1', '--', '--'] },
    { intScore: '20-21', spells: ['--', '2', '1', '1', '1', '1', '--'] },
    { intScore: '22-23', spells: ['--', '2', '2', '1', '1', '1', '1'] },
    { intScore: '24-25', spells: ['--', '2', '2', '2', '1', '1', '1'] },
    { intScore: '26-27', spells: ['--', '2', '2', '2', '2', '1', '1'] },
    { intScore: '28-29', spells: ['--', '3', '2', '2', '2', '2', '1'] },
    { intScore: '30-31', spells: ['--', '3', '3', '2', '2', '2', '2'] },
]

export const SPELLS_KNOWN_ROWS: SpellsKnownRow[] = [
    { level: '1st', spells: ['4', '2', '--', '--', '--', '--', '--'] },
    { level: '2nd', spells: ['5', '3', '--', '--', '--', '--', '--'] },
    { level: '3rd', spells: ['6', '4', '--', '--', '--', '--', '--'] },
    { level: '4th', spells: ['6', '4', '2', '--', '--', '--', '--'] },
    { level: '5th', spells: ['6', '4', '3', '--', '--', '--', '--'] },
    { level: '6th', spells: ['6', '4', '4', '--', '--', '--', '--'] },
    { level: '7th', spells: ['6', '5', '4', '2', '--', '--', '--'] },
    { level: '8th', spells: ['6', '5', '4', '3', '--', '--', '--'] },
    { level: '9th', spells: ['6', '5', '4', '4', '--', '--', '--'] },
    { level: '10th', spells: ['6', '5', '5', '4', '2', '--', '--'] },
    { level: '11th', spells: ['6', '6', '5', '4', '3', '--', '--'] },
    { level: '12th', spells: ['6', '6', '5', '4', '4', '--', '--'] },
    { level: '13th', spells: ['6', '6', '5', '5', '4', '2', '--'] },
    { level: '14th', spells: ['6', '6', '6', '5', '4', '3', '--'] },
    { level: '15th', spells: ['6', '6', '6', '5', '4', '4', '--'] },
    { level: '16th', spells: ['6', '6', '6', '5', '5', '4', '2'] },
    { level: '17th', spells: ['6', '6', '6', '6', '5', '4', '3'] },
    { level: '18th', spells: ['6', '6', '6', '6', '5', '5', '4'] },
    { level: '19th', spells: ['6', '6', '6', '6', '6', '5', '4'] },
    { level: '20th', spells: ['6', '6', '6', '6', '6', '5', '5'] },
]

export const TECHNOMANCER_FEATURES = {
    spells: {
        title: 'SPELLS',
        level: '1st Level',
        text: "You cast spells drawn from the technomancer spell list (see page 338). To learn or cast a spell, you must have an Intelligence score equal to at least 10 + the spell's level. The Difficulty Class for a saving throw against your spell is 10 + the spell's level + your Intelligence modifier.\n\nYou can cast only a certain number of spells of each spell level per day. Your number of spells per day is given on Table 4-10: Technomancer. In addition, you receive bonus spells per day if you have an Intelligence modifier of +1 or higher, as shown on Table 4-11: Technomancer Bonus Spells--note that you only receive these bonus spells once you can cast spells of that level normally. You can also cast 0-level spells. These spells are cast like any other spell, but there is no limit to how many 0-level spells you can cast each day.\n\nYour selection of spells is limited. You begin play knowing four 0-level spells and two 1-level spells of your choice. At each new technomancer level, you learn one or more new spells, as indicated on Table 4-12: Technomancer Spells Known. Unlike spells per day, the number of spells you know isn't affected by your Intelligence modifier.\n\nEvery time you gain a level, you can swap out one spell you already know and learn a single new spell of the same level in its place. In effect, you lose the old spell in exchange for the new one. You must choose whether or not to swap the spell at the same time you gain new spells known for the level.\n\nYou can cast any technomancer spell you know at any time, assuming you have not yet used up your allotment of spells per day for the spell's level. You can also cast a spell using a higher-level spell slot. For instance, if you want to cast a 1st-level spell but have used up all your 1st-level spells for the day, you can use a spell from a 2nd-level slot instead if you have one. You can also decipher magical inscriptions that would otherwise be unintelligible or, as a full action, identify any spells encoded in a spell gem. This does not normally invoke the magic contained within, although it may do so in the case of a cursed or trapped spell gem.",
    },
    spellCache: {
        title: 'SPELL CACHE',
        level: '1st Level',
        type: 'Su',
        text: "As the culmination of your early study of the fundamental forces of the galaxy, you have created a spell cache that allows you to store and access spells. Your spell cache could be a device such as a handheld computer or technological implant; an item such as a ring or staff; or a symbol such as a brand, tattoo, or other permanent modification to your body. While you don't need your spell cache to cast your spells, once per day, you can activate your spell cache to cast any one spell you know and are capable of casting, even if you've expended all your spell slots for that spell's level.\n\nIf your spell cache is damaged, it is restored to full Hit Points the next time you prepare spells. If the spell cache is lost or destroyed, you can replace it after 1 week with a special ritual that takes 8 hours to complete.",
    },
    magicHackIntro: {
        title: 'MAGIC HACKS',
        level: '2nd Level',
        text: 'You have carefully studied the forces that define magic and can manipulate them. You learn your first magic hack at 2nd level, and you learn an additional magic hack every 3 levels thereafter. When casting a spell, you can apply no more than one magic hack that affects the attributes of a spell (such as distant spell or extended spell). If a magic hack allows a saving throw to resist its effects, the DC is equal to 10 + half your technomancer level + your Intelligence modifier.',
    },
    spellFocus: {
        title: 'SPELL FOCUS',
        level: '3rd Level',
        text: 'You gain Spell Focus as a bonus feat.',
    },
    techlore: {
        title: 'TECHLORE',
        level: '3rd Level',
        type: 'Ex',
        text: 'You rewire your mind to give you greater insight into the nature of magic and technology. You gain a +1 insight bonus to Computers and Mysticism checks. This bonus increases by 1 at 6th level and every 3 levels thereafter.',
    },
    weaponSpecialization: {
        title: 'WEAPON SPECIALIZATION',
        level: '3rd Level',
        type: 'Ex',
        text: 'You gain the Weapon Specialization feat as a bonus feat for each weapon type this class grants you proficiency with.',
    },
    cacheCapacitor: {
        title: 'CACHE CAPACITOR',
        level: '6th Level',
        type: 'Su',
        text: "You expand your spell cache into a cache capacitor. As part of regaining your spells each day, you can cast a single spell into your spell cache and have it affect you continuously for 24 hours. The cache capacitor can hold any of the following spells: detect radiation, disguise self, keen senses, or unseen servant. You must know a spell to store it in your cache capacitor. When you cast the spell into your cache capacitor, you expend the spell slot normally and make any decisions required for that spell, but the duration doesn't expire for 24 hours. If the spell in your cache capacitor is dispelled or dismissed, you can spend 5 minutes of uninterrupted concentration to reestablish it, keeping the same decisions you made when you cast it, and gaining whatever duration the spell had remaining. You can't exchange the stored spell for another spell until you again regain your spells.\n\nAt 12th level, your cache capacitor gains a second slot that can hold darkvision, lesser resistant armor, life bubble, or spider climb.\n\nAt 18th level, your cache capacitor gains a third slot that can hold arcane sight, flight (spell level 3rd or lower), see invisibility, or tongues.",
    },
    resolveAttunement: {
        title: 'RESOLVE ATTUNEMENT',
        level: '19th Level',
        type: 'Ex',
        text: 'You recover Resolve Points when you use powerful magic. Each time you cast a 6th-level spell, you regain 1 Resolve Point, up to your normal maximum. This applies only to spells you cast using your normal 6th-level spell slots, not to those you cast using magic items or other methods such as fuse spells.',
    },
    fuseSpells: {
        title: 'FUSE SPELLS',
        level: '20th Level',
        type: 'Ex',
        text: "You can combine lower-level spell slots to cast higher-level spells. As part of casting a spell, you can spend 1 Resolve Point to exchange a number of unused spell slots for a single spell slot of a higher level; this expends the lower-level spell slots. Add up the levels of the expended slots to determine which higher level of spell you can cast (maximum 6th). For instance, you could exchange three 1st-level slots to cast a 3rd-level spell, or you could exchange two 3rd-level slots to cast a 6th-level spell. If you combine spell slots to cast a 6th-level spell, it doesn't count as such for resolve attunement.\n\nFurthermore, you can spend 2 Resolve Points to combine two 6th-level spell slots to cast wish.",
    },
}

export const TECHNOMANCER_MAGIC_HACKS: MagicHack[] = [
    {
        name: 'Countertech',
        level: '2nd Level',
        type: 'Su',
        description:
            "As a reaction when you take damage from an attack by a technological weapon or source within medium range that specifically targets you, you can expend an unused spell slot to disrupt the attack. With a spell slot of 1st to 5th level, you can counter an attack from a technological weapon whose item level is equal to or less than the level of the expended spell slot * 3, to a maximum of your caster level. 6th-level spell slots can counter any weapon with a level equal to or less than your caster level. To successfully counter the attack, you must roll a countertech check (1d20 + your caster level) with a DC equal to 11 + the weapon's level. If the countertech check succeeds, the attack deals half damage. If the countertech check fails, the attack deals normal damage. This magic hack only affects attacks that target you directly; you cannot use countertech against attacks that target an area or that target another person.",
    },
    {
        name: 'Empowered Weapon',
        level: '2nd Level',
        type: 'Su',
        description:
            "As a move action, you can expend an unused spell slot to reconfigure and enhance a weapon you're wielding. Until the start of your next turn, your attacks with the enhanced weapon gain a bonus to attack rolls equal to the level of the spell slot you expended. In addition, your attacks with that weapon deal 1d6 additional damage per level of the expended spell slot. This damage is of the same type the weapon normally deals.",
    },
    {
        name: 'Energize Spell',
        level: '2nd Level',
        type: 'Ex',
        description:
            "Once per day as a move action, you can use a battery or a weapon's power cell to power your spellcasting, enabling you to cast one spell you know without using a spell slot. This expends 20 charges per spell level from the battery or power cell and requires you to touch the battery, power cell, or weapon. You must cast the spell before the start of your next turn, or the charges are wasted with no effect.",
    },
    {
        name: 'Fabricate Tech',
        level: '2nd Level',
        type: 'Sp',
        description:
            "As a full action, you can expend an unused spell slot to temporarily construct a piece of technological gear from raw magic. You can create any single technological item with a level equal to or less than the level of the expended spell slot * 3, to a maximum of your caster level. The item appears in your hands or in an adjacent square. You can use fuse spells with this magic hack. The size of the item cannot exceed 10 bulk or Medium size, and the quality of the item is average. Treat this as a spell of the same level as the expended spell slot. For example, at 4th level, you could expend a 1st-level spell slot to fabricate an item of up to 3rd level, or you could expend a 2nd-level spell slot to fabricate an item of up to 4th level. The item persists for a number of minutes equal to your technomancer level. At the end of this duration, the item disappears. You can't create armor, weapons, magic items, or items with limited uses or charges (such as batteries, drugs, or fuel) with this hack.",
    },
    {
        name: 'Harmful Spells',
        level: '2nd Level',
        type: 'Ex',
        description:
            "When you cast an instantaneous spell that deals damage, you can increase the spell's damage by half your technomancer level. This increased damage applies to all creatures damaged by an area spell, but for spells that target multiple creatures with multiple rays or other attacks (such as magic missile), the increased damage applies only to a single ray or missile. This increased damage doesn't apply to ongoing damage from the spell (such as bleed or burn). This magic hack doesn't increase ability damage or other spell effects, only damage to Stamina Points or Hit Points.",
    },
    {
        name: 'Quick Scan',
        level: '2nd Level',
        type: 'Su',
        description:
            "As a standard action, you can get a general sense of what information is stored on drives or other digital storage media. You must pass your hand in the air near the data source, but don't have to touch it or connect to it. The information you get is very general, such as 'financial records,' 'military records,' or 'spells.' Getting detailed information requires interfacing with the data more directly. If you attempt a quick scan on a creature that stores its memories in a digital medium--to get a sense of the memories stored in a robot, for example--the target can attempt a Will save to negate the scan and prevent you from trying against it again for 24 hours.",
    },
    {
        name: 'Robot Influence',
        level: '2nd Level',
        type: 'Ex',
        description:
            "You can affect constructs, robots, and other creatures that have the technological subtype with your mind-affecting spells, even if they're mindless or normally immune to such effects. However, they receive a +2 bonus to their Will saves against your mind-affecting spells.",
    },
    {
        name: 'Selective Targeting',
        level: '2nd Level',
        type: 'Ex',
        description:
            "When you cast an instantaneous spell with an area effect, you can shape the spell so it doesn't affect one of your allies. Choose one 5-foot square within the spell's area to be unaffected by the spell. At 5th level, you can spend 1 Resolve Point to exclude any number of squares with this ability.",
    },
    {
        name: 'Spell Countermeasures',
        level: '2nd Level',
        type: 'Ex',
        description:
            'You gain a +2 bonus to saving throws against spells and other magical effects.',
    },
    {
        name: 'Technomantic Proficiency',
        level: '2nd Level',
        type: 'Ex',
        description:
            "As a standard action, you can spend 1 Resolve Point to temporarily learn how to use a weapon in combat. Choose a single weapon; you gain proficiency with it (and any identical weapon) for a number of minutes equal to your class level. Each round you use the weapon reduces this magic hack's duration by 1 minute. For example, at 4th level, you could gain proficiency with corona laser rifles for 4 minutes. If you fire such a weapon for 2 rounds, you remain proficient with it for 2 more minutes.",
    },
    {
        name: 'Charging Jolt',
        level: '5th Level',
        type: 'Su',
        description:
            "As a move action, you can expend an unused spell slot to refill charges in a weapon's power cell. This requires you to touch the weapon or its power cell. The power cell regains 10 charges per spell level, up to its capacity. You can also use this ability to jump-start or short out an electronic device, allowing you to attempt an Engineering check to disable a device with a bonus equal to double the level of the spell you expended.",
    },
    {
        name: 'Debug Spell',
        level: '5th Level',
        type: 'Ex',
        description:
            'Any piece of code has bugs, but you can turn the bugs in your spellcode into features. After rolling damage for an instantaneous spell that deals Hit Point damage, you can spend 1 Resolve Point to reroll one die with a result of 1. At 11th level, you can reroll up to two dice with a result of 1, and at 17th level, you can reroll up to three dice with a result of 1. If you were 17th level and cast disintegrate, you could spend 1 Resolve Point to reroll up to three dice that rolled 1s, after rolling and seeing how many 1s you rolled.',
    },
    {
        name: 'Distant Spell',
        level: '5th Level',
        type: 'Ex',
        description:
            "When you cast a spell with a range of close, medium, or long, you can spend 1 Resolve Point to double its range. Spells whose ranges are not defined by distance, as well as spells whose ranges are not close, medium, or long, do not benefit from this magic hack. If the spell affects an area, doubling its range doesn't alter the size of its area.",
    },
    {
        name: 'Extended Spell',
        level: '5th Level',
        type: 'Ex',
        description:
            "When you cast a spell, you can spend 1 Resolve Point to double its duration. This has no effect on spells with a duration of concentration, instantaneous, 1 round or less, or permanent, nor can it increase a spell's duration to more than 24 hours.",
    },
    {
        name: 'Fabricate Arms',
        level: '5th Level',
        type: 'Su',
        description:
            "As a full action, you can expend an unused spell slot to temporarily construct a technological weapon or suit of armor out of raw magic. You can create one suit of armor or weapon with a level equal to or less than the level of the expended spell slot * 3, to a maximum of your caster level. The item appears in your hands, on your person, or in an adjacent square. You can use fuse spells with this magic hack. A weapon can't be larger than two-handed, and the size of the item can't exceed 10 bulk. The quality of the item is average for its type. Treat this as a spell of the same level as the expended spell slot. For example, at 10th level, you could expend a 3rd-level spell slot to fabricate a weapon of 9th level or lower, or expend a 4th-level spell slot to fabricate a suit of armor of 10th level or lower. The armor or weapon persists for a number of rounds equal to your technomancer level. At the end of this duration, the item disappears. You are proficient with (but not specialized in) any weapons you create with this ability. You can't create magic items, weapons made from a special material, or weapons that are expended with use (such as arrows, grenades, or missiles) with this magic hack.",
    },
    {
        name: 'Magic Negation',
        level: '5th Level',
        type: 'Sp',
        description:
            "As a standard action, you can spend 1 RP to temporarily suppress magic, as if using dispel magic. Choose either an ongoing spell or a magic item within 30 feet of you. The magical effects of the spell or magic item are suppressed for 1d4 rounds, and then they return. If the spell's level is higher than you can cast or the item's caster level is greater than yours, you can't suppress it. If you target a spell affecting a creature, the creature can attempt a Will save to stop you from suppressing the spell.",
    },
    {
        name: 'Spell Grenade',
        level: '5th Level',
        type: 'Sp',
        description:
            "You can spend 1 Resolve Point to store a spell with a range of touch in a grenade, allowing you to affect a target within the grenade's blast radius with the spell. Casting a spell with spell grenade uses the spell's standard casting time, and throwing the spell grenade is a standard action. You must throw the grenade before the end of your next turn, or the spell is wasted. You are considered proficient with the grenade for this attack. Choose a single target within the grenade's blast radius; that target is affected by the spell as if you had successfully touched it. The grenade goes off as normal, with all of its usual effects within its blast radius. If you miss the targeted intersection with the grenade, you must choose a target within the grenade's new blast radius. If there are no suitable targets within the grenade's blast radius, the spell is wasted. Spells whose ranges are not touch don't benefit from this magic hack.",
    },
    {
        name: "Diviner's Tap",
        level: '8th Level',
        type: 'Su',
        description:
            "You can hack a computer to set up magical surveillance. This takes 10 minutes and requires a successful Computers check against the device's DC. If you fail, you can't try again on the same device. On a success, your tap lasts for a number of days equal to your caster level. You can program your tap either to give you general information about user activity on the device or to receive a mental alarm when a user accesses or transmits data about a specific topic (getting an idea of the information found). For instance, a user might hold a video call to talk about your exploits. If you chose to receive general information, you might know that a video call took place but not the call's topic. If you chose to have the tap receive an alarm when the topic is you, you'd get the gist of the conversation (but not a complete transcript). Setting up a new diviner's tap ends the duration of any previous one still in effect.",
    },
    {
        name: 'Flash Teleport',
        level: '8th Level',
        type: 'Sp',
        description:
            "As a move action, you can spend 1 Resolve Point to teleport up to 30 feet. You must have line of sight to your destination. This movement doesn't provoke attacks of opportunity.",
    },
    {
        name: 'Mental Mark',
        level: '8th Level',
        type: 'Su',
        description:
            'When an enemy fails a Will save against one of your technomancer spells, it takes a -2 penalty to saving throws and AC for 1 round. When an enemy succeeds at a Will save against one of your technomancer spells, it takes a -1 penalty to saving throws against your spells for 1 round. A creature can take only one penalty from a mental mark at a time.',
    },
    {
        name: 'Spellshot',
        level: '8th Level',
        type: 'Sp',
        description:
            "You can cast an area spell with a casting time of 1 standard action or less through a ranged weapon, allowing you to use the weapon's range rather than the spell's range. You must target a single creature with your attack, and the spell's area is centered on that creature, or originates at the creature's location for a cone or line effect (oriented in whichever direction you choose), even if the spell would normally be centered on or originate from a point. You can fire the weapon as part of the standard action to cast the spell. You must fire the weapon during the round that the casting is completed, or the spell is wasted. If the attack misses, the spell is wasted. Spells with an emanation effect that would be centered on you don't benefit from this magic hack.",
    },
    {
        name: 'Tech Countermeasures',
        level: '8th Level',
        type: 'Su',
        description:
            "As a move action, you can spend 1 Resolve Point to make it more difficult for enemies to target you with technological weapons for 1 round. Until the start of your next turn, as a reaction just before an enemy attacks you with a technological weapon, you can force that enemy to roll the attack twice and take the lower result; if the weapon allows a Reflex save instead of requiring an attack roll, you instead gain the benefit of evasion (as the operative's class feature; see page 93) against the attack. This magic hack has no effect on spells that target you or on weapons or attacks that are not technological in nature.",
    },
    {
        name: 'Widened Spell',
        level: '8th Level',
        type: 'Ex',
        description:
            "When you cast a spell with a burst, emanation, or spread, you can spend 2 Resolve Points to double its radius. For instance, a spell with a 30-foot burst would have a 60-foot burst instead. Spells that don't have an area of one of these three types are not affected by this magic hack.",
    },
    {
        name: 'Countertech Sentinel',
        level: '11th Level',
        type: 'Su',
        description:
            "You can spend 1 Resolve Point to use your countertech magic hack to counter a direct attack against an ally within 15 feet. You can't use countertech sentinel against attacks that target an area. You must have the countertech magic hack to choose this magic hack.",
    },
    {
        name: 'Eternal Spell',
        level: '11th Level',
        type: 'Ex',
        description:
            "Choose one 1st-level spell you know from the list of technomancer spells in the Starfinder Core Rulebook. You can cast it at will, as though it were a 0-level spell. It still counts as one of your 1st-level spells known, not one of your 0-level spells known. You can choose a 1st-level spell from a source other than the Core Rulebook with the GM's permission.",
    },
    {
        name: 'Reboot Mind',
        level: '11th Level',
        type: 'Su',
        description:
            "You can free someone from magical mental control or conditions. As a standard action, you can spend 1 Resolve Point and touch a willing creature. This restarts the subject's brain, ending all mind-affecting effects affecting it, as well as all conditions that could be removed by greater remove condition that were imparted on the creature by mind-affecting effects, but the subject becomes stunned until the end of its next turn. Once you reboot a mind, you can't use this ability again for 24 hours.\n\nYou can attempt to reboot the mind of an ally who is unwilling due to the influence of a mind-affecting effect. In this case, the ally can attempt a new saving throw against the effect at the same DC. If she succeeds, the ally can allow her mind to be rebooted, but if she fails, you waste the expended Resolve Point and action.\n\nYou can use this ability to reboot your own mind. If you're unable to take actions, you can reboot your mind without spending actions, but it must be the first thing you do on your turn, and you are stunned until the end of your next turn.",
    },
    {
        name: 'Seeking Shot',
        level: '11th Level',
        type: 'Su',
        description:
            "As a standard action, you can spend 1 Resolve Point to fire a single shot from a ranged weapon at a target known to you within range. The shot travels to the target, even around corners. Only an unavoidable obstacle or the limit of the weapon's range prevents the shot from reaching the target. This ability negates cover and concealment modifiers, but otherwise the attack is rolled normally.",
    },
    {
        name: 'Phase Shot',
        level: '14th Level',
        type: 'Su',
        description:
            'As a standard action, you can spend 1 Resolve Point to fire a single shot from a ranged weapon at a target known to you within range. The shot travels straight to the target, passing through any nonmagical barrier in its way, ignoring hardness and Hit Points (any magical barrier, such as a wall of force, stops the shot). This ability negates cover and concealment modifiers, but otherwise the attack is rolled normally.',
    },
    {
        name: 'Quickened Spell',
        level: '14th Level',
        type: 'Ex',
        description:
            'You can cast a spell as a move action. You can spend 2 Resolve Points to cast a quickened 0-level spell or 4 Resolve Points to cast a quickened 1st-level spell. You can quicken only spells with a casting time of 1 full action or shorter. At 16th level, you can spend 6 Resolve Points to cast a quickened 2nd-level spell.',
    },
    {
        name: 'Rain of Fire',
        level: '14th Level',
        type: 'Su',
        description:
            'Once per day as a full action, you can spend 2 Resolve Points to shoot a ranged weapon at multiple targets within range; the maximum number of targets is equal to half your technomancer level or the number of shots in your weapon, whichever is lower. Each attack uses your highest attack bonus, and each enemy can be targeted only by a single shot.',
    },
    {
        name: 'Spell Library',
        level: '14th Level',
        type: 'Ex',
        description:
            'You gain one extra spell known for each level of spell you can cast. You must choose the new spells when you gain this magic hack. If you gain access to a higher level of spell after choosing this hack, you gain one extra spell known for that spell level.',
    },
]

export const TECHNOMANCER_BUILDS: TechnomancerBuild[] = [
    {
        name: 'Battlemage',
        theme: 'Mercenary',
        bio: 'Your sorcery is a tool of war, and you fuse it with high-tech weapons.',
        abilityScores:
            'Intelligence is your most important ability score because it enhances your spells and abilities, Constitution helps you stay alive, and Strength makes it easier for you to carry heavy weapons.',
        hacks: [
            'Empowered weapon (2nd)',
            'Fabricate arms (5th)',
            'Spellshot (8th)',
            'Seeking shot (11th)',
            'Phase shot (14th)',
        ],
        feats: [
            'Heavy Armor Proficiency',
            'Heavy Weapon Proficiency',
            'Longarm Weapon Proficiency',
            'Weapon Specialization (heavy weapons)',
        ],
        skills: [
            'Computers',
            'Engineering',
            'Mysticism',
            'Physical Science',
            'Piloting',
        ],
    },
    {
        name: 'Corporate Techmage',
        theme: 'Icon',
        bio: 'You work for an important corporation, and when they need to get something done, they call on you.',
        abilityScores:
            'Intelligence is your most important ability score because it enhances your spells and abilities, and Dexterity increases your chances of not getting shot.',
        hacks: [
            'Fabricate tech (2nd)',
            'Distant spell (5th)',
            "Diviner's tap (8th)",
            'Seeking shot (11th)',
            'Spell library (14th)',
        ],
        feats: [
            'Combat Casting',
            'Greater Spell Penetration',
            'Skill Synergy (Culture and Sense Motive)',
            'Spell Penetration',
        ],
        skills: [
            'Computers',
            'Culture',
            'Engineering',
            'Mysticism',
            'Sense Motive',
        ],
    },
    {
        name: 'Research Scientist',
        theme: 'Scholar',
        bio: 'You use your sorcery to study all the strange things in the universe, and you need to prepare yourself for any danger.',
        abilityScores:
            'Intelligence is your most important ability score because it enhances your spells, your abilities, and many of your skills, and Constitution will help you survive.',
        hacks: [
            'Countertech (2nd)',
            'Magic negation (5th)',
            'Tech countermeasures (8th)',
            'Countertech sentinel (11th)',
            'Rain of fire (14th)',
        ],
        feats: [
            'Greater Iron Will',
            'Iron Will',
            'Skill Synergy (Computers and Engineering, Life Science and Physical Science)',
        ],
        skills: [
            'Computers',
            'Engineering',
            'Life Science',
            'Mysticism',
            'Physical Science',
        ],
    },
    {
        name: 'Thaumaturge',
        theme: 'Scholar',
        bio: "You have devoted your life to the study of magic in all its forms, but you don't shy away from technology.",
        abilityScores:
            'Intelligence is your highest ability score because it enhances your spells and abilities, and Dexterity will allow you to hit more often with spells that require ranged attack rolls.',
        hacks: [
            'Harmful spells (2nd)',
            'Debug spell (5th)',
            'Mental mark (8th)',
            'Eternal spell (11th)',
            'Quickened spell (14th)',
        ],
        feats: [
            'Agile Cast',
            'Greater Spell Penetration',
            'Penetrating Spell',
            'Spell Focus',
            'Spell Penetration',
        ],
        skills: [
            'Computers',
            'Engineering',
            'Life Science',
            'Mysticism',
            'Physical Science',
        ],
    },
]
