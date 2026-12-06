export interface CharacterCreationStep {
    step: string
    title: string
    paragraphs: string[]
    sheetInstructions: string
}

export interface AbilityDescriptionNode {
    name: string
    abbreviation: string
    description: string
    bullets: string[]
}

export interface ThemeDetail {
    name: string
    description: string
    pageRef?: string
}

export interface CharacterCreationDataSchema {
    intro: {
        title: string
        paragraphs: string[]
        sheetCallout: string
    }
    steps: CharacterCreationStep[]
    sidebarPage15: {
        races: { name: string; description: string; pageRef: string }[]
        themes: { name: string; description: string; pageRef: string }[]
        classes: { name: string; description: string; pageRef: string }[]
    }
    detailsPage16_17: {
        alignment: { title: string; text: string }
        armorClass: { title: string; text: string }
        attackBonuses: { title: string; text: string }
        carryingCapacity: { title: string; text: string }
        deity: { title: string; text: string }
        description: { title: string; text: string }
        homeWorld: { title: string; text: string }
        initiative: { title: string; text: string }
        languages: { title: string; text: string }
        resolvePoints: { title: string; text: string }
        savingThrows: { title: string; paragraphs: string[] }
        size: { title: string; text: string }
        speed: { title: string; text: string }
        starship: { title: string; text: string }
    }
    abilityScores: {
        title: string
        paragraphs: string[]
        buyingAbilityScores: {
            title: string
            intro: string
            steps: { number: number; title: string; text: string }[]
        }
        exampleBuying: {
            title: string
            paragraphs: string[]
        }
        table2_1: {
            title: string
            headers: string[]
            rows: { score: string; modifier: string }[]
        }
        table2_2: {
            title: string
            headers: string[]
            rows: {
                source: string
                str: string
                dex: string
                con: string
                int: string
                wis: string
                cha: string
                any: string
            }[]
        }
        table2_3: {
            title: string
            headers: string[]
            rows: { className: string; keyAbility: string }[]
        }
        characterFlaws: {
            title: string
            text: string
        }
        abilityModifiersProTip: {
            title: string
            text: string
        }
        quickPicks: {
            title: string
            text: string
            arrays: { name: string; values: string[] }[]
            example: {
                title: string
                paragraphs: string[]
            }
        }
        rollingScores: {
            title: string
            paragraphs: string[]
            example: {
                title: string
                paragraphs: string[]
            }
        }
        descriptions: AbilityDescriptionNode[]
        modifiersAndChecksText: {
            title: string
            paragraphs: string[]
        }
        levelingUpScores: {
            title: string
            paragraphs: string[]
        }
    }
    healthAndResolve: {
        title: string
        intro: string
        hitPointsAndStamina: {
            title: string
            paragraphs: string[]
        }
        calculatingHitPoints: {
            title: string
            paragraphs: string[]
        }
        calculatingStamina: {
            title: string
            paragraphs: string[]
        }
        temporaryHitPoints: {
            title: string
            paragraphs: string[]
        }
        example: {
            title: string
            paragraphs: string[]
        }
        resolvePoints: {
            title: string
            paragraphs: string[]
        }
        calculatingResolve: {
            title: string
            paragraphs: string[]
        }
        spendingAndRegaining: {
            title: string
            paragraphs: string[]
        }
        generalUses: {
            title: string
            bullets: { category: string; text: string }[]
        }
    }
    alignment: {
        title: string
        intro: string
        goodVersusEvil: { title: string; text: string }
        lawVersusChaos: { title: string; text: string }
        theNineAlignments: {
            title: string
            intro: string
            alignments: { name: string; description: string }[]
        }
        grid: {
            title: string
            headers: string[]
            rows: {
                rowHeader: string
                lawful: string
                neutral: string
                chaotic: string
            }[]
        }
        howToUse: { title: string; paragraphs: string[] }
        changingAlignment: { title: string; paragraphs: string[] }
        alignmentSteps: { title: string; text: string }
    }
    levelingUp: {
        title: string
        paragraphs: string[]
        steps: { step: string; title: string; text: string }[]
        table2_4: {
            title: string
            headers: string[]
            rows: {
                level: string
                xp: string
                abilityIncrease: string
                special: string
            }[]
        }
        multiclassing: { title: string; paragraphs: string[] }
        retraining: { title: string; text: string }
    }
    themesDetail: {
        title: string
        intro: string
        themes: ThemeDetail[]
        themelessCharacters: {
            title: string
            intro: string
            sections: { level: string; title: string; text: string }[]
        }
    }
}

export const CHARACTER_CREATION_DATA: CharacterCreationDataSchema = {
    intro: {
        title: 'CHARACTER CREATION STEPS',
        paragraphs: [
            "As a player of the Starfinder Roleplaying Game, the first thing you need to do is create a character. This is the in-world individual you'll be playing during the game, and it's up to you to create her background and personality. You'll also want to build the character using the game's mechanics to determine her starting capabilities at various tasks and the special abilities she can use during her adventures.",
        ],
        sheetCallout:
            'For each step in the character creation process detailed below, fill in the necessary information in the appropriate field on your character sheet. You can find a blank character sheet at the back of this book or available as a free download at paizo.com.',
    },
    steps: [
        {
            step: 'STEP 1',
            title: 'CREATE A CHARACTER CONCEPT',
            paragraphs: [
                "What sort of science fantasy hero do you want to play? A good way to start character creation is to decide the general thrust of your character's personality, sketching out a few details about her past and thinking about how and why she adventures. During this step, you'll likely want to peruse Starfinder's available races, themes, and classes, so that you have an idea of the options available. The sidebar on page 15 briefly introduces these, so it's a great starting point; full information on races is in Chapters 3 and 13, Chapter 4 presents classes, and pages 28-37 detail themes. Race refers to your species--from bug-like shirrens and reptilian vesk to humans and elves. Themes represent an element of your background, whether it's from your upbringing, training, or destiny; it can be related to your class but doesn't need to be. Classes represent the primary focus of your character's abilities in battle and while adventuring--a technomancer manipulates technology and casts spells, an envoy issues commands and inspires her allies to feats of heroism, and so on.",
                "Once you've considered your options, come up with a brief description of your character, focusing on what sorts of things you want her to be good at (shooting guns, flying starships, and so on). Then consider how best you could model that using this book's rules components. Do you want to play a hulking lizard-creature with an enormous laser rifle? Then a vesk soldier with the mercenary theme is a perfect choice. If a scrappy bipedal rat who likes to burgle is your style, a ysoki operative with the outlaw theme could be the way to go. If you're feeling lost for ideas, try choosing a piece of art from somewhere in the book and creating a character who matches it.",
            ],
            sheetInstructions:
                "Write your own name in the Player field. Depending on how much you've developed your character's background, you may also want to note your character's name and gender and perhaps add a short physical description or a sketch.",
        },
        {
            step: 'STEP 2',
            title: 'CHOOSE A RACE',
            paragraphs: [
                "Your character's race, or species, is one of her most important characteristics. Chapter 3 and the sidebar on page 15 detail Starfinder's core races--many of them quite alien--while Chapter 13 details legacy races iconic to sword-and-sorcery roleplaying games. Your character's race grants her abilities and languages and determines a portion of the Hit Points (HP) she has when you begin play (HP represents how badly she can be hurt before she falls unconscious or dies). Her class will also impact her starting HP total, as described in Step 6.",
                "Your character's race also modifies her ability scores. These are important values that affect many of your character's statistics, but you won't finalize them until Step 5.",
            ],
            sheetInstructions:
                "Put your character's race at the top of your character sheet. Note her starting racial Hit Points and her racial language (if any), as well as the racial abilities she can use. For now, note any points she'll add to or subtract from her ability scores due to her race in the margins next to her ability scores (you'll need this during Step 5!).",
        },
        {
            step: 'STEP 3',
            title: 'CHOOSE A THEME',
            paragraphs: [
                "Next, you can choose a theme for your character, which represents a core aspect of her background and motivations. A theme can help express your character's approach to adventuring--whether she's a bounty hunter, a scholar, or the embodiment of another classic adventuring trope. In addition to reflecting a certain background, a theme provides benefits to an appropriate skill or skills at 1st level and also grants 1 extra point to a specific ability score--you'll finalize your ability scores during Step 5. Starfinder's character themes are summarized in the sidebar above, and presented in detail starting on page 28 along with the rules for being themeless.",
            ],
            sheetInstructions:
                "Write your character's theme at the top of your character sheet and record any bonuses it grants to skills. For now, note the point it adds to an ability score in the margin next to that ability score (you'll need this during Step 5!).",
        },
        {
            step: 'STEP 4',
            title: 'CHOOSE A CLASS',
            paragraphs: [
                "At this point, you're almost ready to finalize your character's ability scores, which are key values you'll need to calculate many of her statistics. First, though, you need to choose your character's class. This affords her access to a suite of heroic abilities, determines how well she can attack, and governs how easily she can shake off or avoid certain harmful effects. Chapter 4 details the seven classes you can play in Starfinder, and the sidebar above provides an overview of the classes' functions and roles.",
                "You don't yet need to note all of your character's class features. You simply need to know which class you want to play, which will tell you the ability scores that will be the most important to you. Each class notes its key ability scores, as well as other particularly helpful ability scores, but for easy reference, Table 2-3 on page 19 lays out the key ability scores for all classes.",
            ],
            sheetInstructions:
                "Put your character's class at the top of your character sheet, then write \"1\" after it to indicate that you're 1st level. Don't worry about other abilities your character gets from her class--you'll handle that in Step 6.",
        },
        {
            step: 'STEP 5',
            title: 'FINALIZE ABILITY SCORES',
            paragraphs: [
                "Now that you've made the most important decisions about your character, it's time to fill in her statistics. Your character's ability scores determine a wide array of her capabilities and consist of six values: Strength, Dexterity, Constitution, Intelligence, Wisdom, and Charisma. To learn how to calculate your ability scores, see Ability Scores beginning on page 18. That section will also tell you how to determine your ability score modifiers, which affect the calculation of many of the values described on your character sheet and later in this section.",
            ],
            sheetInstructions:
                "Record your ability scores in the appropriate fields on your character sheet. Next to the scores, write down each score's modifier.",
        },
        {
            step: 'STEP 6',
            title: 'APPLY YOUR CLASS',
            paragraphs: [
                "Now, determine the powers, special abilities (called class features), and other key statistics your character gains from being 1st level in her class. The table at the beginning of each class section includes your character's base attack bonus, which helps determine how good she is at attacking. You'll add this base value to her melee and ranged attacks; see Chapter 8 for more details on combat. That table also indicates your character's base bonuses for her Fortitude, Reflex, and Will saving throws. See Step 9 for more information on saving throws.",
                "Additionally, your character's class affects her total Stamina Points (SP). Stamina Points measure how much punishment she can absorb before it begins to really hurt her and reduce her Hit Points. At 1st level, you gain the number of Stamina Points listed in your class + your Constitution modifier. At 1st level, you also add the number of Hit Points indicated in your class to the number of Hit Points you gain from your race. (See page 22 for more about Hit Points and Stamina Points.)",
                "Finally, your character's class influences how many skill ranks she can assign per level (see Step 7), and determines her armor and weapon proficiencies (see Step 8).",
            ],
            sheetInstructions:
                "Note your character's total Stamina Points as well as her total starting Hit Points. Record her base attack bonus and the base saving throw bonuses she receives from her class. (Step 9 explains how to calculate your character's final saving throw modifiers.) Also write down your character's 1st-level class features.",
        },
        {
            step: 'STEP 7',
            title: 'ASSIGN SKILL RANKS AND CHOOSE FEATS',
            paragraphs: [
                "Next, figure out what skills you want your character to be good at, whether it's using technology or surviving in the wilderness. At each level, she gains skill ranks, representing her growing know-how and training. The number of ranks she gains at each level equals her Intelligence modifier + an amount determined by her class (but she always gains at least 1), and you can allocate the ranks to any skills you want. Some skills are called out as class skills in your class entry--these are skills tied to your class, and you automatically get a +3 bonus if you put a skill rank into them. (You can still put ranks into skills that aren't class skills; you just don't get the special +3 bonus when you do.) For more on skills and how they work, including information about trained-only skills and penalties for wearing armor while using skills, see Chapter 5.",
                "Once you've assigned your character's skill ranks, choose her feats. Most characters begin play with one feat, though humans gain a racial bonus feat. Feats are a good way to boost an element of your character that might be lacking. For example, Toughness grants extra Stamina Points, while Bodyguard lets you protect nearby allies from attacks. See Chapter 6 for more information.",
            ],
            sheetInstructions:
                "Assign your character's skill ranks on your character sheet--remember, her ranks in a skill can never exceed her character level! If any of the selected skills are class skills, note that she receives a +3 class skill bonus in the appropriate box. Include her ability score modifier for each skill. Note her feats, and if any provide bonuses to skills, put them in the skills box for miscellaneous modifiers. Finally, add up and record her total skill modifier for each skill that isn't a trained-only skill.",
        },
        {
            step: 'STEP 8',
            title: 'BUY EQUIPMENT',
            paragraphs: [
                "At 1st level, your character has 1,000 credits to spend on armor, weapons, and other supplies (though your GM may give you alternative instructions for how to choose your gear). Armor and weapons are often the most important--keep in mind that your character's class determines the types of weapons and armor that she is proficient with. Your character's weapon determines the damage she can deal in combat, while armor affects her Energy Armor Class (EAC) and Kinetic Armor Class (KAC)--see Step 9 for more on Armor Class. Additionally, there are other staples that can help your character during play. For more on the equipment available and how much it costs, see Chapter 7.",
            ],
            sheetInstructions:
                "Once you've spent your character's credits, note the equipment she owns as well as any remaining credits. Record your weapons on the appropriate lines, as well as their relevant details, including how much damage each weapon deals (see page 240 for details about how to calculate damage).",
        },
        {
            step: 'STEP 9',
            title: 'FILL IN THE FINISHING DETAILS',
            paragraphs: [
                'Now add the following details to your character sheet: Alignment, Armor Class (EAC and KAC), Attack Bonuses, Carrying Capacity, Deity, Description, Home World, Initiative, Languages, Resolve Points, Saving Throws, Size, Speed, and Starship. (See the detailed protocols on each parameter below).',
            ],
            sheetInstructions:
                "Once you've recorded all of this information on your character sheet, you're ready for adventure!",
        },
    ],
    sidebarPage15: {
        races: [
            {
                name: 'Android',
                description:
                    'Artificial people with mechanical components, formerly built as servants but now recognized as citizens.',
                pageRef: 'Page 42',
            },
            {
                name: 'Human',
                description:
                    "Extremely versatile and adaptable race that's constantly expanding and exploring.",
                pageRef: 'Page 44',
            },
            {
                name: 'Kasatha',
                description:
                    'Four-armed race from a distant desert world with a highly traditional culture.',
                pageRef: 'Page 46',
            },
            {
                name: 'Lashunta',
                description:
                    'Charismatic and telepathic race of scholars with two subspecies: one tall and lean, the other short and muscular.',
                pageRef: 'Page 48',
            },
            {
                name: 'Shirren',
                description:
                    'Insectile race that broke away from a locustlike hive, community-minded but addicted to individual choice.',
                pageRef: 'Page 50',
            },
            {
                name: 'Vesk',
                description:
                    'Warlike reptilian race that recently declared a truce with the others--for now.',
                pageRef: 'Page 52',
            },
            {
                name: 'Ysoki',
                description:
                    'Also called "ratfolk," these short, furry scavengers make up for their short size with big personalities.',
                pageRef: 'Page 54',
            },
        ],
        themes: [
            {
                name: 'Ace Pilot',
                description:
                    'Skillful operator of starships and other vehicles who is obsessed with all related knowledge and lore.',
                pageRef: 'Page 29',
            },
            {
                name: 'Bounty Hunter',
                description:
                    'Unstoppable tracker who knows how to stay hot on the trail of those who flee.',
                pageRef: 'Page 30',
            },
            {
                name: 'Icon',
                description:
                    "Popular and respected celebrity who can leverage the public's adoration for specific needs.",
                pageRef: 'Page 31',
            },
            {
                name: 'Mercenary',
                description:
                    'Well-trained soldier of fortune who can work equally well as a combat grunt or a squad leader.',
                pageRef: 'Page 32',
            },
            {
                name: 'Outlaw',
                description:
                    'Wanted criminal with back-alley connections to black markets and associates who can fend off legal trouble.',
                pageRef: 'Page 33',
            },
            {
                name: 'Priest',
                description:
                    'Dedicated and knowledgeable adherent to a philosophy or religion who commands clout among other followers.',
                pageRef: 'Page 34',
            },
            {
                name: 'Scholar',
                description:
                    'Skilled researcher and cutting-edge thinker with a broad base of knowledge and a thirst to expand it.',
                pageRef: 'Page 35',
            },
            {
                name: 'Spacefarer',
                description:
                    'Restless explorer who has strong intuition and has collected deep knowledge of alien biology and topology.',
                pageRef: 'Page 36',
            },
            {
                name: 'Xenoseeker',
                description:
                    "Guru of alien life-forms who finds that meeting them is one of life's most rewarding accomplishments.",
                pageRef: 'Page 37',
            },
            {
                name: 'Themeless',
                description:
                    "One who doesn't fit into any niche above but forges a personal path of determination and training.",
                pageRef: 'Page 28',
            },
        ],
        classes: [
            {
                name: 'Envoy',
                description:
                    'Charismatic people person good at a wide range of skills who inspires allies to accomplish great heroic feats.',
                pageRef: 'Page 60',
            },
            {
                name: 'Mechanic',
                description:
                    'Master of machines and technology whose tinkering produces a drone companion or a powerful brain implant.',
                pageRef: 'Page 68',
            },
            {
                name: 'Mystic',
                description:
                    'Magic user whose mysterious connection to a powerful force grants abilities that break the laws of the universe.',
                pageRef: 'Page 82',
            },
            {
                name: 'Operative',
                description:
                    'Stealthy combatant with wide-ranging know-how who is adept at taking advantage of unprepared foes.',
                pageRef: 'Page 92',
            },
            {
                name: 'Solarian',
                description:
                    'Disciplined warrior whose mastery of the stars grants either a weapon or armor made of stellar power.',
                pageRef: 'Page 100',
            },
            {
                name: 'Soldier',
                description:
                    'Expert with a huge range of armor, guns, and melee weapons who specializes in certain types of gear.',
                pageRef: 'Page 110',
            },
            {
                name: 'Technomancer',
                description:
                    'Magic user who is preternaturally attuned to technology and can use it to unlock powerful effects.',
                pageRef: 'Page 118',
            },
        ],
    },
    detailsPage16_17: {
        alignment: {
            title: 'Alignment',
            text: "Note your character's alignment, which plays a role in her personality. See page 24 for more information.",
        },
        armorClass: {
            title: 'Armor Class',
            text: "Energy Armor Class (EAC) and Kinetic Armor Class (KAC) represent how difficult your character is to hit in combat. Energy Armor Class represents her ability to avoid injury when hit with energy attacks, such as lasers. Kinetic Armor Class represents her ability to avoid injury when hit with physical attacks, such as bullets. (See page 240 for more information.) The values for EAC and KAC each begin at 10. Add your character's Dexterity modifier to each value. Then add the EAC bonus and KAC bonus that her armor provides to the respective values. You'll also want to note your character's Armor Class against combat maneuvers, which is her KAC + 8.",
        },
        attackBonuses: {
            title: 'Attack Bonuses',
            text: "You noted your character's base attack bonus in Step 6, but you still need to calculate her total attack bonuses with melee, ranged, and thrown weapons. To do so, add her Strength modifier to her melee and thrown attacks, and add her Dexterity modifier to her other ranged attacks. Then add any miscellaneous modifiers from feats or class features to the appropriate attacks.",
        },
        carryingCapacity: {
            title: 'Carrying Capacity',
            text: 'This is how much bulk your character can carry based on her Strength score. She is encumbered (see page 275) when carrying an amount of bulk equal to or greater than half her Strength score, and overburdened (see page 276) when carrying an amount of bulk equal to or greater than her total Strength score.',
        },
        deity: {
            title: 'Deity',
            text: 'Note the deity your character worships, if any. See page 482 for more information on religions and philosophies in Starfinder.',
        },
        description: {
            title: 'Description',
            text: "If you haven't already, write a short description of your character.",
        },
        homeWorld: {
            title: 'Home World',
            text: "This is where your character was raised, whether it's a planet, a space station, or even an asteroid. (See Chapter 12 for inspiration.)",
        },
        initiative: {
            title: 'Initiative',
            text: "Your character's initiative modifier is added to her initiative checks to determine the order in which she acts in combat. In tactical combat, initiative is determined at start using 4d6 + Dex Modifier + Feats. Runs highest count to lowest with the higher counts acting before those with lower during each Tick.",
        },
        languages: {
            title: 'Languages',
            text: 'Your character begins play speaking and reading Common, her racial tongue (if any), and the language of her home world (if any). If she has a positive Intelligence modifier, she knows a number of additional languages equal to that value. See pages 40-41 for more on languages and a list of languages to choose from.',
        },
        resolvePoints: {
            title: 'Resolve Points',
            text: "Your character can use Resolve Points for many important purposes, including replenishing her Stamina Points and powering some class features and other abilities. At 1st level, your character has a number of Resolve Points equal to 1 + the ability score modifier for her class's key ability score. For more information on Resolve Points, see page 22.",
        },
        savingThrows: {
            title: 'Saving Throws',
            paragraphs: [
                'From time to time, your character will need to determine whether she can avoid or shake off an effect or spell. When this happens, the GM will call for a Fortitude, Reflex, or Will saving throw, depending on the situation.',
                "A saving throw is a d20 roll to which you add your character's base saving throw bonus of the appropriate type and other applicable modifiers. Your character's class determines her base bonus to each type of saving throw. Additionally, you apply her Constitution modifier to her Fortitude saving throws, her Dexterity modifier to her Reflex saving throws, and her Wisdom modifier to her Will saving throws--and you must do so even if a relevant ability score modifier is negative. Finally, you apply any additional modifiers to specific saving throws as appropriate, such as bonuses from feats or other abilities.",
            ],
        },
        size: {
            title: 'Size',
            text: "Your character's race determines her size (see page 255).",
        },
        speed: {
            title: 'Speed',
            text: "Your character's land speed at the beginning of play is 30 feet, unless she has an ability that modifies it (or penalties from armor or encumbrance). See Chapter 8 for more information on speed and movement.",
        },
        starship: {
            title: 'Starship',
            text: "While you can play Starfinder without the starship rules, most adventures assume the PCs are (or will soon be) crew members of a shared starship. Ask your GM whether you'll be starting out with a starship or potentially acquiring one as part of an adventure. If you begin with a starship, ask the GM for its statistics, and find out whether you're able to customize it--at the very least, every ship needs a good name! See Chapter 9 for more on starships.",
        },
    },
    abilityScores: {
        title: 'ABILITY SCORES',
        paragraphs: [
            "Your character has six ability scores that represent her basic attributes and raw potential: Strength, Dexterity, Constitution, Intelligence, Wisdom, and Charisma. These scores are factored into nearly all of your character's capabilities--for instance, Dexterity determines her agility and the steadiness of her aim, Intelligence represents education and reasoning ability, and so on. (For more information on what each ability represents, see Ability Descriptions starting on page 20.) Ability scores generally range from 3 to 18, and an average score is 10.",
            "Different abilities will be more or less important to you depending on what sort of character you want to play, and each class has a key ability score that is central to that class's features to help you make sure you get the right abilities to succeed in that role. Table 2-3 on page 19 lists the key ability score for each class; the first page of each class entry also lists the class's key ability score, as well as other abilities that are helpful for that class, if not quite as important.",
            "Presented below is Starfinder's default method for generating ability scores, referred to as the buying ability scores system. These rules allow you to customize your abilities to build exactly the character you want. Additionally, we present two optional systems: ability quick picks lets you choose from several predetermined arrays for speed and convenience, while advanced players may be interested in the rolling ability scores system, which gives you the fun of randomly generating a character, sometimes with dramatic strengths and weaknesses. You need to use only one of these systems--check with your GM to see if she has a preference for which one you should use. When in doubt, use the buying ability scores method.",
        ],
        buyingAbilityScores: {
            title: 'BUYING ABILITY SCORES',
            intro: 'In this method, you customize your ability scores by "buying" them using a pool of points. Since the purpose of this system is to help you build exactly the character you want, before starting to customize your ability scores, first decide what you want your character\'s race (Chapter 3), class (Chapter 4), and theme (see page 28) to be. Once you\'ve got those firmly in mind, follow the steps below in order:',
            steps: [
                {
                    number: 1,
                    title: 'Start with a score of 10 in each ability.',
                    text: 'On your character sheet or a piece of scratch paper, write down all six abilities--Strength, Dexterity, Constitution, Intelligence, Wisdom, and Charisma--and put a 10 next to each of them.',
                },
                {
                    number: 2,
                    title: 'Add and subtract points for race.',
                    text: "Races in Starfinder are often naturally gifted in some abilities and less so in others. The first page of each race entry lists these advantages and disadvantages in terms of points you add or subtract from specific starting ability scores; you can also look at Table 2-2 to see all the racial advantages and disadvantages at a glance. For instance, a shirren starts out with +2 points to Constitution and +2 points to Wisdom, but -2 points to Charisma (meaning you'd add 2 points to your starting Constitution and Wisdom scores, but subtract 2 from your starting Charisma score). Some races, like humans, are so versatile as a race that they get points they can put in any single ability. Once you know your racial modifiers, add or subtract those points from your starting scores of 10.",
                },
                {
                    number: 3,
                    title: 'Add points for theme.',
                    text: 'Each theme gives you a single ability point to apply to an ability score. For instance, choosing the ace pilot theme gives you +1 point in Dexterity, while the themeless option lets you apply an extra point to any ability score you choose. The points granted by each theme can be found in its description or on Table 2-2. Once you know your theme, add that point to the designated ability.',
                },
                {
                    number: 4,
                    title: 'Spend 10 points customizing your scores.',
                    text: "Now that you've got your baseline scores, which incorporate modifications for class and theme, you get a pool of 10 extra points to assign to your ability scores as you see fit. You apply these to your existing ability scores on a 1-for-1 basis--if you have a Dexterity score of 12 and you add a point from your pool, you now have a Dexterity score of 13. You can divide these points up however you want, but you can't make any individual score higher than 18. (Later on, as you level up and gain ability-boosting gear, your ability scores may rise above 18, but 18 is the highest value any character can start with.) Be sure to spend all 10 of your ability points--you can't save them for later.",
                },
                {
                    number: 5,
                    title: 'Record ability scores and ability modifiers.',
                    text: "Once you've spent all your points, you're done. Write your final ability scores in the appropriate boxes on your character sheet, and then check Table 2-1 to find the corresponding ability modifier for each one, and write those down as well. Modifiers are explained in Ability Modifiers and Ability Checks on page 21.",
                },
            ],
        },
        exampleBuying: {
            title: 'Example of Buying Ability Scores',
            paragraphs: [
                "Let's say you're building a vesk soldier--you saw the art on page 27, and immediately started imagining a gruff but loyal mercenary who plays by her own rules.",
                'You start out with 10 in every ability, like any character. You already know you want to be a vesk, and looking at Table 2-2, you see that her race grants her +2 points to Strength and +2 points to Constitution, but -2 points to Intelligence. You apply those to your starting scores of 10, so now your scores look like this:',
                'STR 12, DEX 10, CON 12, INT 8, WIS 10, CHA 10',
                'Next, you apply a theme. You know you want her to be a mercenary, and you see from the table that the mercenary theme gives her +1 point to Strength, making your scores these:',
                'STR 13, DEX 10, CON 12, INT 8, WIS 10, CHA 10',
                "So far, you're spot on for your concept--plenty strong but not particularly bright. Now it's time to take your 10 discretionary points and assign them. Table 2-3 tells you that a soldier's key ability score is either Strength (for fighting hand-to-hand) or Dexterity (for shooting projectile weapons). You're imagining her charging into combat with a big assault hammer, so you go ahead and spend 5 points to get her Strength from 13 to 18, the strongest anyone of her level can be. At the same time, though, you know there will be situations where she wants to use guns, so you spend 4 more points to bring her Dexterity up to 14. With 1 point left to spend, you consider adding it to Intelligence to offset her racial disadvantage there, then decide it's more fun to add it to Charisma--she may be a brute, but she should be charming in her own way. So these are your final scores:",
                'STR 18, DEX 14, CON 12, INT 8, WIS 10, CHA 11',
                "You write those down on your character sheet, then locate the appropriate ability modifiers on the table above and write those down in the boxes marked for them next to each ability score--an 18 equals a +4 modifier, a 14 equals a +2, and so on. Now you're ready to move on to the rest of character creation!",
            ],
        },
        table2_1: {
            title: 'TABLE 2-1: ABILITY SCORES AND MODIFIERS',
            headers: ['ABILITY SCORE', 'ABILITY MODIFIER'],
            rows: [
                { score: '1', modifier: '-5' },
                { score: '2', modifier: '-4' },
                { score: '3', modifier: '-4' },
                { score: '4', modifier: '-3' },
                { score: '5', modifier: '-3' },
                { score: '6', modifier: '-2' },
                { score: '7', modifier: '-2' },
                { score: '8', modifier: '-1' },
                { score: '9', modifier: '-1' },
                { score: '10', modifier: '+0' },
                { score: '11', modifier: '+0' },
                { score: '12', modifier: '+1' },
                { score: '13', modifier: '+1' },
                { score: '14', modifier: '+2' },
                { score: '15', modifier: '+2' },
                { score: '16', modifier: '+3' },
                { score: '17', modifier: '+3' },
                { score: '18', modifier: '+4' },
                { score: '19', modifier: '+4' },
                { score: '20', modifier: '+5' },
                { score: '21', modifier: '+5' },
                { score: '22', modifier: '+6' },
                { score: '23', modifier: '+6' },
                { score: '24', modifier: '+7' },
                { score: '25', modifier: '+7' },
                { score: '26', modifier: '+8' },
            ],
        },
        table2_2: {
            title: 'TABLE 2-2: ABILITY POINTS FROM RACE & THEME',
            headers: [
                'SOURCE',
                'STR',
                'DEX',
                'CON',
                'INT',
                'WIS',
                'CHA',
                'ANY',
            ],
            rows: [
                {
                    source: 'RACE - Android',
                    str: '--',
                    dex: '+2',
                    con: '--',
                    int: '+2',
                    wis: '--',
                    cha: '-2',
                    any: '--',
                },
                {
                    source: 'RACE - Human',
                    str: '--',
                    dex: '--',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '+2',
                },
                {
                    source: 'RACE - Kasatha',
                    str: '+2',
                    dex: '--',
                    con: '--',
                    int: '-2',
                    wis: '+2',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'RACE - Lashunta (Damaya)',
                    str: '--',
                    dex: '--',
                    con: '-2',
                    int: '+2',
                    wis: '--',
                    cha: '+2',
                    any: '--',
                },
                {
                    source: 'RACE - Lashunta (Korasha)',
                    str: '+2',
                    dex: '--',
                    con: '--',
                    int: '-2',
                    wis: '--',
                    cha: '+2',
                    any: '--',
                },
                {
                    source: 'RACE - Shirren',
                    str: '--',
                    dex: '--',
                    con: '+2',
                    int: '--',
                    wis: '+2',
                    cha: '-2',
                    any: '--',
                },
                {
                    source: 'RACE - Vesk',
                    str: '+2',
                    dex: '--',
                    con: '+2',
                    int: '-2',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'RACE - Ysoki',
                    str: '-2',
                    dex: '+2',
                    con: '--',
                    int: '+2',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Ace Pilot',
                    str: '--',
                    dex: '+1',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Bounty Hunter',
                    str: '--',
                    dex: '--',
                    con: '+1',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Icon',
                    str: '--',
                    dex: '--',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '+1',
                    any: '--',
                },
                {
                    source: 'THEME - Mercenary',
                    str: '+1',
                    dex: '--',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Outlaw',
                    str: '--',
                    dex: '+1',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Priest',
                    str: '--',
                    dex: '--',
                    con: '--',
                    int: '--',
                    wis: '+1',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Scholar',
                    str: '--',
                    dex: '--',
                    con: '--',
                    int: '+1',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Spacefarer',
                    str: '--',
                    dex: '--',
                    con: '+1',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '--',
                },
                {
                    source: 'THEME - Xenoseeker',
                    str: '--',
                    dex: '--',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '+1',
                    any: '--',
                },
                {
                    source: 'THEME - Themeless',
                    str: '--',
                    dex: '--',
                    con: '--',
                    int: '--',
                    wis: '--',
                    cha: '--',
                    any: '+1',
                },
            ],
        },
        table2_3: {
            title: 'TABLE 2-3: KEY ABILITY SCORES BY CLASS',
            headers: ['CLASS', 'KEY ABILITY SCORE'],
            rows: [
                { className: 'Envoy', keyAbility: 'Charisma' },
                { className: 'Mechanic', keyAbility: 'Intelligence' },
                { className: 'Mystic', keyAbility: 'Wisdom' },
                { className: 'Operative', keyAbility: 'Dexterity' },
                { className: 'Solarian', keyAbility: 'Charisma' },
                { className: 'Soldier', keyAbility: 'Strength or Dexterity' },
                { className: 'Technomancer', keyAbility: 'Intelligence' },
            ],
        },
        characterFlaws: {
            title: 'Optional Rule: Character Flaws',
            text: "The buying ability scores method makes sure that your character is always at least close to average--your race might push you slightly below the average of 10, but you won't be severely hampered. Sometimes, however, it's fun to play a character with a major flaw. If you want to reduce any ability scores for your character below what this system would normally allow, that's fine--playing a brutish soldier with an Intelligence of 5 or a noodle-armed technomancer with a Strength of 4 could allow for some fun roleplaying opportunities--but you don't get to reassign those lost ability points elsewhere. Beware making your scores so low that your character can't keep up with the rest of the party!",
        },
        abilityModifiersProTip: {
            title: 'Pro Tip: Ability Modifiers',
            text: "Ability modifiers are the values you'll use most often in gameplay to modify rolls and checks--positive modifiers add to your results, while negative modifiers subtract. As you can see on Table 2-1, however, ability modifiers increase only with each new even ability score you reach. While odd scores are still good to have--they can enable you to qualify for feats and get you that much closer to the next ability modifier threshold, making it easier to achieve higher scores when it's time to level up--some players try to customize their ability scores to have as many even ability scores as possible, thus making sure they're not \"overpaying\" for a particular ability modifier.",
        },
        quickPicks: {
            title: 'OPTIONAL METHOD: ABILITY QUICK PICKS',
            text: "Sometimes you're making a character in a hurry and don't care about precisely customizing your ability scores. If that's the case for you, you can pick one of the arrays below and assign each value to the ability score of your choice--for instance, if your array is 18, 14, 11, 10, 10, 10, you put the 18 in one ability score (probably your class's key ability score), the 14 in a different score, and so on until they've all been assigned. Under this method, choices like race and theme don't affect your ability scores--you just choose which score goes in which ability, and you're good to go. The focused array creates a specialist, the split array makes someone with multiple talents, and the versatile array makes a jack-of-all-trades.",
            arrays: [
                {
                    name: 'FOCUSED',
                    values: ['18', '14', '11', '10', '10', '10'],
                },
                { name: 'SPLIT', values: ['16', '16', '11', '10', '10', '10'] },
                {
                    name: 'VERSATILE',
                    values: ['14', '14', '14', '11', '10', '10'],
                },
            ],
            example: {
                title: 'Example of Ability Quick Picks',
                paragraphs: [
                    "Let's say you're making a ysoki technomancer with the outlaw theme. With the quick picks system, you don't need to know anything except which abilities are most important for your character. Fortunately, all the classes offer guidance in this regard in their Key Ability Score sections--you can find a quick summary on Table 2-3.",
                    "In this case, let's say you decide you want your character to be fairly specialized, so you select the focused array, and the technomancer class advises you to put your best score (18) in Intelligence, and your next highest (14) in Dexterity. You decide to put the 11 in Constitution, to help you better survive the rigors of adventuring, and put the three remaining 10s in Strength, Wisdom, and Charisma. And that's all there is--you write those values down on your character sheet, look at Table 2-1 to jot down the corresponding ability modifier for each ability score, then move on to the rest of character creation.",
                ],
            },
        },
        rollingScores: {
            title: 'OPTIONAL METHOD: ROLLING ABILITY SCORES',
            paragraphs: [
                "The buying ability scores method works great if you want to create a perfectly customized, balanced character. But sometimes you want to inject a little randomness, and let the dice decide what kind of character you're going to play. For that, you can use this alternative ability rolling method. Be warned--the same randomness that makes this system fun also allows it to sometimes create characters significantly more (or less) powerful than the buying ability scores system or other Starfinder rules assume. Check with your GM to make sure she's okay with that possibility before employing this method.",
                "To begin, roll four six-sided dice (4d6) and discard the lowest die result, adding the three remaining results together and recording the sum on a piece of scratch paper. Repeat this process until you've generated six numbers, then distribute them as you see fit--these become your starting scores for those abilities (rather than the standard 10).",
                "Once this is done, go ahead and follow steps 2 and 3 from the buying ability scores method, adding and subtracting points for your race and theme. The only difference with this method is that instead of starting with a 10 in each ability score, you start with whatever value you rolled and assigned. You still can't have any single ability score higher than 18. If points from a race or theme would push you over that amount, you still just get the 18, and those additional points are lost; they can't be assigned anywhere else. Once you've done this, skip straight to Step 5 and record your ability scores and modifiers--you don't get any discretionary points to assign.",
            ],
            example: {
                title: 'Example of Rolling Ability Scores',
                paragraphs: [
                    "Let's say you've decided to create a shirren mystic, and you've gotten your GM's permission to roll your ability scores.",
                    'First, you roll your starting scores. Your first roll is excellent: a 6, two 5s, and a 1. You discard the 1, for a total score of 16, and write them down. You repeat this process five more times, and ultimately end up with scores of 16, 16, 15, 14, 13, and 5. Above average in almost every way, but with one big shortcoming!',
                    "Table 2-3 tells you Wisdom is the key ability score for mystics, so you put one of your 16s there, and assign the other to Charisma--you want your shirren to be a leader and be good at making friends with aliens. You put the 15 in Constitution, 14 in Dexterity, 13 in Intelligence, and 5 in Strength (you really should've hit the gym more after all that time in zero-g). So now your scores look like this:",
                    'STR 5, DEX 14, CON 15, INT 13, WIS 16, CHA 16',
                    "Now it's time to make adjustments for your race and theme. You already know you want to be a shirren, which grants +2 points to both Constitution and Wisdom but -2 points to Charisma. So you include those modifications and the scores become:",
                    'STR 5, DEX 14, CON 17, INT 13, WIS 18, CHA 14',
                    "You also choose the priest theme, because you like the idea of a bug-headed missionary, which grants 1 point to Wisdom--but you're already maxed out, so that point would disappear! Instead of letting it go, you opt to go back and swap the initial placement of the 16 in Wisdom and 15 in Constitution, then go through the steps again. Now your race and theme make you hit that 18 Wisdom perfectly, and your Constitution is 1 point higher, like so:",
                    'STR 5, DEX 14, CON 18, INT 13, WIS 18, CHA 14',
                    "Those are your final scores--there are no points to spend. Note that through rolling, this character ended up with both higher and lower scores than the vesk soldier from our buying ability scores example. That's the risk of the rolling system--this mystic is going to be excellent at spellcasting and using other abilities relying on Wisdom, and still pretty great in most other areas, but severely hampered by that low Strength score when it comes to how much he can carry or his ability to deal damage in hand-to-hand combat.",
                ],
            },
        },
        descriptions: [
            {
                name: 'Strength',
                abbreviation: 'Str',
                description:
                    'Strength measures muscle and physical power. A character with a Strength score of 0 is unconscious.',
                bullets: [
                    'Melee attack rolls and attack rolls made with thrown weapons (such as grenades).',
                    'Damage rolls when using melee weapons or thrown weapons (but not grenades).',
                    'Athletics skill checks.',
                    'Strength checks (for breaking down doors and the like).',
                    'How much gear your character can carry (see page 167).',
                ],
            },
            {
                name: 'Dexterity',
                abbreviation: 'Dex',
                description:
                    'Dexterity measures agility, balance, and reflexes. A character with a Dexterity score of 0 is unconscious.',
                bullets: [
                    'Ranged attack rolls, such as those made with projectile weapons and energy weapons, as well as some spells.',
                    'Energy Armor Class (EAC) and Kinetic Armor Class (KAC); see page 240 for details.',
                    "Reflex saving throws (for leaping out of harm's way).",
                    'Acrobatics, Piloting, Sleight of Hand, and Stealth skill checks.',
                ],
            },
            {
                name: 'Constitution',
                abbreviation: 'Con',
                description:
                    "Constitution represents your character's health. A living creature whose Constitution score reaches 0 dies.",
                bullets: [
                    "Stamina Points (see page 22), which represent the damage your character can shrug off before it starts to be a problem. If this score changes enough to alter its modifier, your character's Stamina Points increase or decrease accordingly.",
                    'Fortitude saves (to resist diseases, poisons, and similar threats).',
                ],
            },
            {
                name: 'Intelligence',
                abbreviation: 'Int',
                description:
                    'Intelligence represents how well your character learns and reasons, and is often associated with knowledge and education. Animals have Intelligence scores of 1 or 2, and any creature capable of understanding a language has a score of at least 3. A character with an Intelligence score of 0 is unconscious.',
                bullets: [
                    'The number of bonus languages your character knows at the start of the game. Even if this modifier is a penalty, your character can still use her starting languages unless her Intelligence score is lower than 3. See page 40 for more about languages.',
                    'The number of skill ranks gained each level, though your character always gets at least 1 skill rank per level.',
                    'Computers, Culture, Engineering, Life Science, Medicine, Physical Science, and some Profession skill checks.',
                    "Bonus technomancer spells. The minimum Intelligence score needed to cast a technomancer spell is 10 + the spell's level.",
                ],
            },
            {
                name: 'Wisdom',
                abbreviation: 'Wis',
                description:
                    "Wisdom describes a character's common sense, intuition, and willpower. A character with a Wisdom score of 0 is unconscious.",
                bullets: [
                    'Will saving throws (for defending against things like magical mind control).',
                    'Mysticism, Perception, Sense Motive, Survival, and some Profession skill checks.',
                    "Bonus mystic spells. The minimum Wisdom score needed to cast a mystic spell is 10 + the spell's level.",
                ],
            },
            {
                name: 'Charisma',
                abbreviation: 'Cha',
                description:
                    "Charisma measures a character's personality, personal magnetism, ability to lead, and appearance. A character with a Charisma score of 0 is unconscious.",
                bullets: [
                    'Bluff, Diplomacy, Disguise, Intimidate, and some Profession skill checks.',
                    "Checks that represent attempts to influence others, including the envoy's extraordinary abilities.",
                ],
            },
        ],
        modifiersAndChecksText: {
            title: 'ABILITY MODIFIERS AND ABILITY CHECKS',
            paragraphs: [
                'The right-hand column in Table 2-1 shows the ability modifier corresponding to each ability score. This modifier is applied to die rolls related to your abilities, such as skill checks, attacks, and more. Nearly every roll is affected by your abilities in some way, often with additional modifiers from other sources, but they generally involve your ability modifier rather than your actual ability score. When you determine your ability scores, make sure to note their respective ability modifiers on your character sheet. If a change to an ability score ever alters its modifier, be sure to adjust any statistics that rely on that modifier.',
                'Sometimes, a situation or ability might require you to attempt something called an ability check. In such instances, instead of attempting a check involving both your abilities and other factors (such as skills or saving throws that reflect your training and expertise), you attempt a check using just 1d20 + your ability modifier. This represents you trying to use your raw, untrained talent for that particular ability, such as attempting a Strength check to kick down a door. See page 242 for more information.',
                'In the rare instance that you need to determine ability modifiers beyond the numbers presented in the table, such as for extreme high-level play, ability modifiers can be determined by subtracting 10 from the ability score and dividing that result by 2, rounding down if the final result is a fraction. For example, an ability score of 41 would have an ability modifier of +15 (since 41 - 10 = 31 and 31 / 2 = 15-1/2, which rounds down to 15).',
            ],
        },
        levelingUpScores: {
            title: 'LEVELING UP AND ABILITY SCORES',
            paragraphs: [
                "Every 5 levels (at 5th, 10th, 15th, and 20th levels), you get to increase and customize your ability scores. Each time you reach one of these level thresholds, choose four of your ability scores to increase. If that ability score is 17 or higher (excluding any ability increases from personal upgrades--see page 212), it increases permanently by 1. If it's 16 or lower, it increases permanently by 2. You can't apply more than one of these increases to the same ability score at a given level, but unlike at 1st level, these increases can make your ability scores go higher than 18.",
                "For example, let's say you're leveling up your android technomancer with the following scores:",
                'STR 10, DEX 16, CON 10, INT 18, WIS 11, CHA 10',
                'You might decide to increase your Dexterity, Constitution, Intelligence, and Wisdom. Because your Intelligence is 17 or higher, it would increase by 1 to a score of 19. The other three scores would increase by 2, giving you these final scores:',
                'STR 10, DEX 18, CON 12, INT 19, WIS 13, CHA 10',
                'The next time you can increase your ability scores, you could decide to increase those same abilities again, or you could pick a different subset. For more details on leveling up, see page 26.',
            ],
        },
    },
    healthAndResolve: {
        title: 'HEALTH AND RESOLVE',
        intro: 'Starfinder is an adventure game, which means that two very important qualities are key to your survival: the amount of punishment you can take without dying, and your ability to stick to your convictions in the face of adversity. These are tracked through three different systems of points: Hit Points (HP), Stamina Points (SP), and Resolve Points (RP).',
        hitPointsAndStamina: {
            title: 'HIT POINTS AND STAMINA POINTS',
            paragraphs: [
                'Hit Points and Stamina Points are tightly intertwined: while Stamina Points represent how many bruises and dings you can reliably shake off without suffering any lasting damage, Hit Points reflect how many actual injuries you can sustain while still staying upright and conscious. In contrast, Resolve Points (RP) are more of an indicator of your willpower and gumption, and this pool measures your ability to overcome your physical limitations as well as to employ core tenets of your training, even when the odds seem long.',
                'Each system of points is described in detail below.',
                'Hit Points (HP) measure how robust and healthy you are--a reduction in Hit Points represents physical wounds, illness, or another serious physical impairment. Stamina Points (SP), by contrast, measure your readiness and energy, and they replenish more quickly and easily. When you take damage--whether from an attack, a spell, a disease, or some other source--it reduces your pool of Stamina Points first, and any damage beyond your remaining Stamina Points comes out of your Hit Points. Think of Stamina Points like your ability to shake off a punch; the first one may not do any lasting damage, but eventually you get worn down and start hurting. If your Hit Points ever drop to 0, you are dying and must become stable, or you might die for good (see Injury and Death on page 250).',
                "You replenish your Stamina Points by spending 1 Resolve Point (see page 23) and taking 10 uninterrupted minutes to rest and catch your breath. Up to once per day, you can regain some Hit Points and all of your Stamina Points after 8 full hours of uninterrupted rest (see Regaining Daily-Use Abilities and Spells on page 262; an 8-hour rest counts as a 10-minute rest to regain SP), but you can also regain them through the use of magic or technology. Sources of magical and technological healing state in their descriptions whether they restore Hit Points or Stamina Points. Usually, healing can restore points you've lost, but can't raise your total capacity, though certain types of magic may temporarily ignore this restriction (see Temporary Hit Points below).",
            ],
        },
        calculatingHitPoints: {
            title: 'Calculating Hit Points',
            paragraphs: [
                "At 1st level, you gain the number of Hit Points listed in your race entry + the number of Hit Points listed in your class's description, reflecting the overall durability of your race as well as the hardiness you've gained from your training.",
                "At 2nd level and at every level thereafter, you gain the number of Hit Points listed in your class's description, reflecting the greater influence your training and experience has played in your toughness.",
            ],
        },
        calculatingStamina: {
            title: 'Calculating Stamina Points',
            paragraphs: [
                'Your Stamina Points are determined by your Constitution score and your class. At each level, you gain a number of Stamina Points equal to the SP value listed in your class description + your Constitution modifier (even if your Constitution modifier is negative, the total amount gained can never be less than 0).',
            ],
        },
        temporaryHitPoints: {
            title: 'Temporary Hit Points',
            paragraphs: [
                "Some forms of magic can give you temporary Hit Points that last for only a limited amount of time, and can even exceed your normal number of Hit Points. If you have any temporary Hit Points, whether or not they exceed your maximum, you lose these temporary points first before you lose Stamina Points. Temporary Hit Points can't be restored through healing.",
            ],
        },
        example: {
            title: 'Example',
            paragraphs: [
                "Let's say you're making a brand-new 1st-level character: a human soldier. You find the entry for humans in the Races chapter (page 44) and see that a human receives 4 Hit Points at 1st level. You then look at the soldier in the Classes chapter (page 110), which tells you that a soldier gains 7 Hit Points at 1st level, giving your character a total of 11 Hit Points at 1st level. The class entry also tells you that a soldier receives Stamina Points equal to 7 + his Constitution modifier at each level. You go back and check your abilities. Let's say that after rolling and applying your soldier's racial traits, he has a Constitution score of 14, which means his Constitution modifier is +2. So your soldier has 9 Stamina Points (7 + 2) at 1st level. Remember, you're adding only his ability modifier (+2), not the ability score itself!",
                'Once your soldier has gone on a few adventures and gained enough experience to advance to 2nd level, he gains additional Hit Points based on his class. In this case, he gains 7 more Hit Points--remember, your character gets Hit Points from his race only at 1st level! For his Stamina Points, you do the same thing you did at 1st level, adding 7 Stamina Points from his class and 2 Stamina Points from his Constitution modifier. So your soldier now has a total of 18 Hit Points and 18 Stamina Points.',
            ],
        },
        resolvePoints: {
            title: 'RESOLVE POINTS',
            paragraphs: [
                'As a hero in Starfinder, you have resolve--an intrinsic reservoir of grit and luck tied to your talents and often enhanced by your class. Your pool of Resolve Points (RP) allows you to carry on even when everything seems lost.',
            ],
        },
        calculatingResolve: {
            title: 'Calculating Resolve Points',
            paragraphs: [
                'You have a number of Resolve Points equal to half your character level (rounded down, but minimum 1) + the modifier of your key ability score (the ability score that is most important to your class--see page 58). Even if you have a negative modifier, you always have at least 1 Resolve Point.',
                "For example, let's say you're creating a 1st-level mystic (whose key ability score is Wisdom) with a Wisdom score of 16 (a modifier of +3). Half your character level rounded down would normally be 0, so thank goodness for that minimum of 1! Add in the 3 from your Wisdom modifier, and your mystic has a total of 4 Resolve Points.",
            ],
        },
        spendingAndRegaining: {
            title: 'Spending and Regaining Resolve Points',
            paragraphs: [
                "Resolve Points can be spent in a number of ways, and many classes let you spend them to activate class features and regain resources. Some abilities don't require you to spend points, but are active only as long as you have a minimum number of Resolve Points available--for instance, an envoy with at least 1 Resolve Point remaining in her pool can use her expertise class feature to roll an extra die on Sense Motive checks without spending the point. Your Resolve Points can never drop below 0. Dying causes you to lose Resolve Points. If you would lose Resolve Points due to dying and don't have any remaining, you're dead. (See Injury and Death on page 250 for more information.)",
                'Up to once per day, characters can regain any spent Resolve Points by getting a full 8 hours of uninterrupted rest.',
            ],
        },
        generalUses: {
            title: 'General Uses for Resolve Points',
            bullets: [
                {
                    category: 'Regaining Stamina Points',
                    text: "You can spend 1 Resolve Point to regain lost Stamina Points, up to your normal maximum. Using this ability requires 10 minutes of uninterrupted rest--if you're interrupted partway through this process, you neither regain your Stamina Points nor lose the Resolve Point. You must take 10 consecutive minutes of uninterrupted rest to use this ability and cannot simply rest in intervals that total 10 minutes.",
                },
                {
                    category: 'Stabilizing',
                    text: "If you are dying and you have enough Resolve Points, you can spend a number of Resolve Points equal to one-quarter your maximum (minimum 1 RP, maximum 3 RP) on your turn to immediately stabilize. This means you're no longer dying, but you remain unconscious. If you don't have at least 3 Resolve Points remaining when you are dying, you lose Resolve Points as per the dying rules (see Injury and Death on page 250).",
                },
                {
                    category: 'Staying in the Fight',
                    text: 'If you are stable and have enough Resolve Points, or if you were knocked unconscious from nonlethal damage (see page 252), you can spend 1 Resolve Point at the start of your turn to heal 1 Hit Point. You are no longer dying, you immediately become conscious, and you can take your turn as normal. You can spend Resolve Points to regain Hit Points only if you are at 0 Hit Points and stable, and you cannot heal more than 1 Hit Point in this way. You cannot spend Resolve Points to both stabilize and stay in the fight in the same round.',
                },
            ],
        },
    },
    alignment: {
        title: 'ALIGNMENT',
        intro: "Alignment is a quick way to characterize an individual's personality, morality, and predilections. It encompasses two axes: good-evil and law-chaos. Each axis works as a spectrum, with a neutral option in the middle, and the two axes can be combined in any form, resulting in nine alignment combinations.",
        goodVersusEvil: {
            title: 'GOOD VERSUS EVIL',
            text: "The good-evil axis describes a character's sense of morality. A good alignment implies altruism, desire to help the innocent, and respect for the life and dignity of sentient beings. An evil alignment implies selfishness, willingness to harm and oppress others for fun or profit, and lack of compassion. Neutral characters might see themselves as outside the moral spectrum or simply lack the commitment to make personal sacrifices to help others.",
        },
        lawVersusChaos: {
            title: 'LAW VERSUS CHAOS',
            text: "The law-chaos axis describes a character's flexibility and adherence to rules. A lawful alignment implies keeping one's word, respecting authority and tradition, following laws or a personal code, and judging those who fail to do the same. A chaotic alignment implies desire for freedom, making one's own decisions, and distrust of authority. Neutral characters fall between these extremes, with no inherent compulsion to obey or rebel. Note that lawful does not necessarily mean obeying the laws of a given society--a lawful character may have a strong personal sense of honor at odds with his society or might adhere to the practices of his native planet instead of those of a planet he's currently visiting.",
        },
        theNineAlignments: {
            title: 'THE NINE ALIGNMENTS',
            intro: "These descriptions are just suggestions, and different characters may act more or less in accordance with their alignments. While player characters can be of any alignment, it's usually easiest for everyone in a party to be good or neutral, as mixing good and evil characters can create unwanted conflict and frustration.",
            alignments: [
                {
                    name: 'Lawful Good',
                    description:
                        "You act as a good person is expected by society to act. You're honorable and compassionate, you keep your word, and you fight injustice in a disciplined fashion. You believe that rules and structure are necessary for a healthy society, but only if they help people do the right thing. Other alignments may see you as simplistic and as valuing ideological purity over progress.",
                },
                {
                    name: 'Neutral Good',
                    description:
                        "You believe in doing the right thing and helping others, but you don't bother enforcing an ideology. You have little time for self-righteousness from either law-keepers or rebels, and you don't care if others think of you as inconsistent or detached as long as you're working toward the greater good.",
                },
                {
                    name: 'Chaotic Good',
                    description:
                        "You follow your conscience and make up your own mind. You resent anyone's attempt to limit you, and you know that sometimes you have to break the rules to do what is right. While you generally have good intentions, people can sometimes find you difficult to work with and unpredictable.",
                },
                {
                    name: 'Lawful Neutral',
                    description:
                        "You follow a code, and don't willingly break it, whether that's societal law or a personal ethos. You feel that order and organization are the only things holding society together, and while you believe in authority, you don't confuse it with morality--the system may hurt as well as help, but it's better than no system at all. Others may resent your inflexibility, but at least you're dependable.",
                },
                {
                    name: 'Neutral',
                    description:
                        "You may hold an aloof philosophical commitment to balance and neutrality, but more likely you simply don't hold any particular inclinations toward other alignments. You likely prefer good to evil, but don't go out of your way to uphold it. You act in your own self-interest and may be keenly aware that the universe considers mortal beliefs to be irrelevant. Nonsentient creatures are always considered neutral, as they lack the self-awareness to make informed choices and simply act on instinct or programming.",
                },
                {
                    name: 'Chaotic Neutral',
                    description:
                        "You follow your whims and don't worry about the consequences. You resent attempts to control you, and you act in your own self-interest. You're not committed to spreading anarchy--that would require too much conviction--and your actions aren't random, but merely unconstrained. You don't enjoy hurting others, but you don't worry overmuch about protecting them. You believe in living for the moment and reinventing yourself as necessary.",
                },
                {
                    name: 'Lawful Evil',
                    description:
                        "You believe that a civilization supported by laws, hierarchies, and social contracts is inherently preferable to chaos. At the same time, you believe in using those rules to get what you want, regardless of whom it hurts. While you're always thinking about how to get ahead, you're willing to serve and rise through the ranks if necessary. You keep your word and obey the letter of the law, and you care about tradition, loyalty, and order--but not freedom, dignity, or life. While you may cite the greater good, ultimately your actions are meant to benefit only you.",
                },
                {
                    name: 'Neutral Evil',
                    description:
                        "You're the embodiment of amoral self-interest. You do whatever you feel like without remorse, and have neither a fondness for order nor a need to create conflict. You lack empathy and may harm others just for the fun of it. Though you're capable of long-term planning and working in a group, you turn on allies instantly if it is to your benefit.",
                },
                {
                    name: 'Chaotic Evil',
                    description:
                        "You adore conflict and destruction, as it gives you the chance to show your strength. You follow your greed, hatred, and lust without restraint, making you brutal and unpredictable. You don't really understand loyalty and would rather be feared than loved. You have an instinctive desire to smash anything that tries to restrain you.",
                },
            ],
        },
        grid: {
            title: 'ALIGNMENT DIAGRAM MATRIX',
            headers: ['MORALITY', 'LAWFUL', 'NEUTRAL', 'CHAOTIC'],
            rows: [
                {
                    rowHeader: 'GOOD',
                    lawful: 'Lawful Good',
                    neutral: 'Neutral Good',
                    chaotic: 'Chaotic Good',
                },
                {
                    rowHeader: 'NEUTRAL',
                    lawful: 'Lawful Neutral',
                    neutral: 'Neutral',
                    chaotic: 'Chaotic Neutral',
                },
                {
                    rowHeader: 'EVIL',
                    lawful: 'Lawful Evil',
                    neutral: 'Neutral Evil',
                    chaotic: 'Chaotic Evil',
                },
            ],
        },
        howToUse: {
            title: 'HOW TO USE ALIGNMENT',
            paragraphs: [
                "Alignment in Starfinder is a descriptive tool meant to help describe a given character's personality, rather than a straitjacket determining what someone can or can't do. A good character can still do evil, and an evil character can do good. In some cases, a GM may decide that an action is drastic enough to result in a shift of alignment (see Changing Alignment below). More often, though, it simply reflects the fact that alignment is not absolute--no mortal character is perfectly good or evil, lawful or chaotic. Differing cultural practices and belief systems, combined with the fact that even people (or gods!) who share similar values rarely see eye to eye on everything, mean that an alignment can encompass a wide range of contradictory beliefs and actions. A character might be generally kind, generous, and law abiding, yet hold some belief or prejudice that other characters find abhorrent. Another character might decide that killing one innocent in order to save many is a sad but acceptable course of action. Whether these characters could be considered lawful good is left up to you and your gaming group--and as with all rules, the GM is the ultimate arbiter of what it means to be a given alignment.",
                "In addition to its use for individual characters, alignment is also listed in stat blocks for creatures and races. The listed alignment doesn't represent something hard-coded into a creature's genes, but rather the most common alignment found in the species or society. With the exception of outsiders like angels or devils who are literally physical manifestations of certain alignments or ideologies, individuals of any species can be of any alignment, and under the right circumstances, an individual creature from a race normally described with one alignment may buck the trend and turn out to be quite different.",
                "Alignment, like the moral philosophies it attempts to represent, is messy, uncertain, and culturally relative, but the ultimate goal of Starfinder is to have fun. If you don't enjoy the interactions facilitated by the alignment system, feel free to ignore it altogether.",
            ],
        },
        changingAlignment: {
            title: 'Changing Alignment',
            paragraphs: [
                "While certain forms of magic may operate differently depending on a character's alignment, and gods rarely grants spells to worshipers whose alignments oppose their own, alignment in Starfinder is primarily a storytelling aid rather than a rule. If a GM feels a player's actions aren't reflecting his character's chosen alignment, she should let him know--and if the divergence is extreme enough, she may allow or require the player to change his alignment accordingly. Likewise, if a player wants to alter his character's alignment to reflect shifts in his character, he should talk with his GM about making that change (though frequent changes likely represent a chaotic alignment).",
            ],
        },
        alignmentSteps: {
            title: 'Alignment Steps',
            text: 'Occasionally the rules dealing with alignment refer to "steps"--this means the number of alignment shifts between two alignments (as they appear on the Alignment diagram above). Note that diagonally adjacent alignments are separated by two "steps"; a lawful neutral character is one step away from a lawful good alignment and three steps from chaotic evil.',
        },
    },
    levelingUp: {
        title: 'LEVELING UP',
        paragraphs: [
            'As player characters overcome challenges, they gain experience points (also called "XP") as a quantification of everything they\'ve learned and practiced. As the PCs attain more experience points, they advance in character level, gaining new and improved abilities at each level. Characters advance in character level (or "level up") when they earn specific amounts of experience points--the Experience Point Total column of Table 2-4: Character Advancement shows the experience points needed to reach each level. Typically, leveling up occurs at the end of a game session, when your GM awards that session\'s XP, or between the end of that session and the start of the next.',
            'The process of advancing a character works in much the same way as generating a character, except that your previous choices concerning race, ability scores, class, skills, theme, and feats cannot be changed. Adding a level generally gives you new class features; additional skill ranks to spend; more Hit Points, Stamina Points, and Resolve Points; and possibly an additional feat or theme benefit, or even extra ability points (see Table 2-4: Character Advancement).',
            'Follow the steps below to advance your character:',
        ],
        steps: [
            {
                step: 'STEP 1',
                title: 'APPLY ANY ABILITY INCREASES',
                text: "Every 5 levels, you get to increase and customize your character's ability scores. Each time you reach one of these level thresholds (5th, 10th, 15th, and 20th--see Table 2-4), choose four of his ability scores to increase. If a chosen score is 17 or higher (excluding ability increases from personal upgrades--see page 212), it increases permanently by 1. If it's 16 or lower, it increases by 2. You can't apply more than one of these increases to the same ability score for a given level. Unlike during character creation, ability score increases gained from leveling up can push your character's ability scores above 18. If an ability score increase results in a change to an ability modifier, don't forget to adjust any statistics that rely on that modifier, such as attack bonuses, saving throws, total skill bonuses, Resolve Points, Stamina Points, and the DCs of class features and spells. Note that ability score increases are effective retroactively; when your character's ability score increases, it increases his total number of ability-based statistics--things like Resolve Points, Stamina Points, or skill ranks--as if he had the higher value at previous levels as well. For example, a mechanic with an Intelligence score of 17 has a modifier of +3, and thus gets 7 skill ranks to spend at each level (see Chapter 5). If at 4th level he increases his Intelligence score to 18, he'll have a modifier of +4, and thus get 8 skill ranks to spend from this level forward--but he'll also get 3 additional ranks to assign, reflecting the ranks he would have received if he'd had an Intelligence score of 18 at his first 3 levels. For more information on ability scores, see page 18.",
            },
            {
                step: 'STEP 2',
                title: 'ADD NEW CLASS FEATURES',
                text: "Your character can either advance to the next level of his current class or take a level in a different class (see Multiclassing below). See Chapter 4 for the features your class gains at each level. Increase your character's Hit Points by the number that his class grants him, increase his Stamina Points by the amount specified in the class plus his Constitution modifier, adjust his saving throw and attack bonuses, and integrate the class features he gains at that level (including choosing any new spells he has gained if he's a spellcaster). In addition to any new class features he gains, some class features he received at lower levels may improve at higher levels, so be sure to check whether his existing class features have gotten better.",
            },
            {
                step: 'STEP 3',
                title: 'ADD NEW FEATS OR THEME BENEFITS',
                text: 'Your character gets a new feat at every odd-numbered level. This is in addition to any bonus feats he might get from his class. When choosing a new feat, be sure to check the prerequisites to make sure your character qualifies for it (see Chapter 6). Your character gains a new benefit from his theme (see page 28) at 6th level, 12th level, and 18th level.',
            },
            {
                step: 'STEP 4',
                title: 'INVEST SKILL RANKS',
                text: "Whenever your character levels up, he gains a number of new skill ranks based on his class and his Intelligence modifier (see page 132); as a result of his Intelligence modifier increasing. Invest these new skill ranks in skills (he can invest in existing skills or new skills), keeping in mind that his ranks in any one skill can't exceed his character level. If any of his ability score modifiers increased in Step 1, don't forget to adjust those bonuses to his skill checks.",
            },
        ],
        table2_4: {
            title: 'TABLE 2-4: CHARACTER ADVANCEMENT',
            headers: [
                'CHARACTER LEVEL',
                'EXPERIENCE POINT TOTAL',
                'ABILITY INCREASE',
                'SPECIAL',
            ],
            rows: [
                {
                    level: '1st',
                    xp: '--',
                    abilityIncrease: '--',
                    special: '1st feat, theme benefit',
                },
                {
                    level: '2nd',
                    xp: '1,300',
                    abilityIncrease: '--',
                    special: '--',
                },
                {
                    level: '3rd',
                    xp: '3,300',
                    abilityIncrease: '--',
                    special: '2nd feat',
                },
                {
                    level: '4th',
                    xp: '6,000',
                    abilityIncrease: '--',
                    special: '--',
                },
                {
                    level: '5th',
                    xp: '10,000',
                    abilityIncrease: '1st',
                    special: '3rd feat',
                },
                {
                    level: '6th',
                    xp: '15,000',
                    abilityIncrease: '--',
                    special: 'Theme benefit',
                },
                {
                    level: '7th',
                    xp: '23,000',
                    abilityIncrease: '--',
                    special: '4th feat',
                },
                {
                    level: '8th',
                    xp: '34,000',
                    abilityIncrease: '--',
                    special: '--',
                },
                {
                    level: '9th',
                    xp: '50,000',
                    abilityIncrease: '--',
                    special: '5th feat',
                },
                {
                    level: '10th',
                    xp: '71,000',
                    abilityIncrease: '2nd',
                    special: '--',
                },
                {
                    level: '11th',
                    xp: '105,000',
                    abilityIncrease: '--',
                    special: '6th feat',
                },
                {
                    level: '12th',
                    xp: '145,000',
                    abilityIncrease: '--',
                    special: 'Theme benefit',
                },
                {
                    level: '13th',
                    xp: '210,000',
                    abilityIncrease: '--',
                    special: '7th feat',
                },
                {
                    level: '14th',
                    xp: '295,000',
                    abilityIncrease: '--',
                    special: '--',
                },
                {
                    level: '15th',
                    xp: '425,000',
                    abilityIncrease: '3rd',
                    special: '8th feat',
                },
                {
                    level: '16th',
                    xp: '600,000',
                    abilityIncrease: '--',
                    special: '--',
                },
                {
                    level: '17th',
                    xp: '850,000',
                    abilityIncrease: '--',
                    special: '9th feat',
                },
                {
                    level: '18th',
                    xp: '1,200,000',
                    abilityIncrease: '--',
                    special: 'Theme benefit',
                },
                {
                    level: '19th',
                    xp: '1,700,000',
                    abilityIncrease: '--',
                    special: '10th feat',
                },
                {
                    level: '20th',
                    xp: '2,400,000',
                    abilityIncrease: '4th',
                    special: '--',
                },
            ],
        },
        multiclassing: {
            title: 'MULTICLASSING',
            paragraphs: [
                'Most characters continue to advance in their chosen classes for their entire careers, gaining ever more impressive abilities. Sometimes, however, you might want your character to cross-train and pick up some of the abilities of a different class. When such a character levels up, instead of gaining the next level of his existing class, he can add a level of a new class, adding all the 1st-level class features of that class to his existing class features. This is referred to as "multiclassing."',
                'For example, let\'s say a 5th-level soldier decides to dabble in the magical arts and adds 1 level of technomancer when he next advances in level (such a combination of levels is commonly written "soldier 5/technomancer 1"). Such a character retains the class features and abilities of a 5th-level soldier--his bonus feats, style techniques, armor and weapon proficiencies, and other class features--but also gains the class features and abilities consisting of those gained from being a 1st-level technomancer, such as the ability to cast 1st-level technomancer spells and the technomancer\'s spell cache class feature. He adds all of the Hit Points, Stamina Points, base attack bonuses, and saving throw bonuses from the 1st-level technomancer on top of those gained from being a 5th-level soldier, and is still considered a 6th-level character (his character level is 6th).',
                "It's important to keep track of which effects and prerequisites rely on a character level versus class level. For example, feats might require a minimum class level or character level, while almost all class features are based on the character's level in the class that grants that feature. Casting spells is an exception--when determining caster level, a character adds together his levels from different spellcasting classes (such as mystic and technomancer).",
                'A multiclassed character can have more than one key ability score. For each class, your key ability score remains the same as normal for that class (and for the class features that rely on that score). For any key ability score calculation not tied to class, such as determining your maximum Resolve Points, use whichever key ability score has the highest value (and therefore the highest modifier).',
                "You can take as many levels of as many different classes as you want, but while it might seem tempting to be a dilettante, spreading yourself thin comes with a cost. Since you always start at the ground floor with a new class, it's easy to end up with a bunch of low-level abilities that can't compete with the higher-level abilities of a single-class character of the same level. For instance, an envoy 3/soldier 4/technomancer 3 may be well-rounded, but she's going to get stomped into pudding by a 10th-level soldier, and she will be consistently outperformed by the other 10th-level characters in her party.",
            ],
        },
        retraining: {
            title: 'RETRAINING',
            text: "In general, decisions made about your character when leveling up are permanent; you can't go back and change his ability scores, feats, skills, and so forth later on. For characters who desperately want to change their past and replace abilities, however, there is a technological solution: the mnemonic editor, a device by which old knowledge and abilities can be edited out of your character's brain and permanently replaced with new ones, thus allowing you to partially rebuild your character--with your GM's permission, of course. For more information, see the device's description on page 226.",
        },
    },
    themesDetail: {
        title: 'CHARACTER THEMES',
        intro: "A character theme represents a focus for your character, which may be a result of your background, upbringing, training, or mystic destiny. You select a character theme at 1st level, gaining special benefits that reflect major aspects of that theme at 1st, 6th, 12th, and 18th levels. All abilities are extraordinary abilities unless otherwise noted. With your GM's permission, you can even create your own theme that fits your character concept perfectly!",
        themes: [
            {
                name: 'ACE PILOT',
                description:
                    'Thanks to steady hands and nerves of steel, you are skilled at operating starships and other vehicles. See page 29 for more information.',
                pageRef: 'page 29',
            },
            {
                name: 'BOUNTY HUNTER',
                description:
                    'Almost nothing will stop you from tracking down your quarries and returning them dead or alive. See page 30 for more information.',
                pageRef: 'page 30',
            },
            {
                name: 'ICON',
                description:
                    'You are a popular and respected celebrity within the bounds of colonized space. See page 31 for more information.',
                pageRef: 'page 31',
            },
            {
                name: 'MERCENARY',
                description:
                    'You are a well-trained soldier of fortune who works well with your companions in battle. See page 32 for more information.',
                pageRef: 'page 32',
            },
            {
                name: 'OUTLAW',
                description:
                    'Whether you are guilty or not, you are a wanted criminal in a city, on a planet, or even throughout the galaxy. See page 33 for more information.',
                pageRef: 'page 33',
            },
            {
                name: 'PRIEST',
                description:
                    'Your unshakable devotion to a philosophy or religion forms the core of your personality. See page 34 for more information.',
                pageRef: 'page 34',
            },
            {
                name: 'SCHOLAR',
                description:
                    'As an academic, you have a broad knowledge base and a thirst to expand it. See page 35 for more information.',
                pageRef: 'page 35',
            },
            {
                name: 'SPACEFARER',
                description:
                    'You live your life among the stars, seeking new worlds to explore and yearning for the next adventure. See page 36 for more information.',
                pageRef: 'page 36',
            },
            {
                name: 'XENOSEEKER',
                description:
                    'As you travel outside of Pact Worlds space, you strive to make contact with alien life-forms. See page 37 for more information.',
                pageRef: 'page 37',
            },
            {
                name: 'THEMELESS',
                description:
                    "You don't fit neatly into any of the above categories, or you see yourself as a blank slate. See below for more information.",
                pageRef: 'page 28',
            },
        ],
        themelessCharacters: {
            title: 'THEMELESS CHARACTERS',
            intro: 'If you decide that none of the themes above fit your particular character concept, you can choose not to have a theme. You then gain the following benefits at the listed levels. A themeless character is considerably less powerful than a character with a theme, so choose this option with care.',
            sections: [
                {
                    level: '1st',
                    title: 'General Knowledge (1st)',
                    text: 'You gain a class skill of your choice when you create a themeless character. Also, you gain an ability adjustment of +1 to any ability score you choose.',
                },
                {
                    level: '6th',
                    title: 'Certainty (6th)',
                    text: 'Once per day before you roll a skill check, you can gain a +2 bonus to that skill for that check.',
                },
                {
                    level: '12th',
                    title: 'Extensive Studies (12th)',
                    text: 'Choose a skill that is a class skill for you. Once per day, you can reroll one such skill check before learning the results of the roll. You must take the second result, even if it is worse.',
                },
                {
                    level: '18th',
                    title: 'Steely Determination (18th)',
                    text: 'Increase your pool of Resolve Points by 1.',
                },
            ],
        },
    },
}
