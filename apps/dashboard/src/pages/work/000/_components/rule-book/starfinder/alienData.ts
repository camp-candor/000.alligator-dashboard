export interface StarfinderTerm {
    name: string
    description: string
}

export interface DialogueNode {
    speaker: string
    text: string
    style?: 'normal' | 'narrator' | 'context'
}

export interface CharacterProfile {
    name: string
    description: string
    color: string
}

export interface StarfinderSchema {
    systemName: string
    edition: string
    tabs: string[]
    welcome: {
        title: string
        paragraphs: string[]
    }
    gettingStarted: {
        title: string
        intro: string
        sections: {
            title: string
            boldLetter?: string
            paragraphs: string[]
        }[]
    }
    whatsInThisBook: {
        title: string
        paragraphs: string[]
    }
    glossary: {
        title: string
        intro: string
        terms: StarfinderTerm[]
    }
    overviewOfPlay: {
        title: string
        intro: string
        aspects: StarfinderTerm[]
    }
    exampleOfPlay: {
        title: string
        cast: CharacterProfile[]
        scenario: string
        dialogues: DialogueNode[]
    }
}

export const STARFINDER_CORE_SCHEMA: StarfinderSchema = {
    systemName: 'Mythokahn',
    edition: 'Core Rulebook',
    tabs: [
        'OVERVIEW',
        'TACTICAL RULES',
        'CHARACTER CREATION',
        'RACES',
        'CLASSES',
        'SKILLS',
        'FEATS',
        'EQUIPMENT',
        'STARSHIPS',
        'MAGIC AND SPELLS',
        'GAME MASTERING',
        'SETTING',
        'PATHFINDER LEGACY',
    ],
    welcome: {
        title: 'WELCOME TO MYTHOKAHN',
        paragraphs: [
            'Delving into ruinous altars in search of lost magic, you walk a scorched earth heavy with the slow, sweet rot of a fading world. In these desolate, sweltering lands, the Marked match wits with corporate technomancers and iron-clad tyrants, contending with the ancestral voices clamoring within their very marrow. Whether strafing dragon-crewed attack vessels across sulfur skies or defending a desperate colony from deadly predators of the bog, every spell woven and every blade drawn is a seance written in Marrow-Ink and blood.',
            'Whether your tools are ballistic rifles, calcified armor, esoteric ancestral magic, or the terrifying weight of prophetic conviction, this Fifth Edition-compatible roleplaying game charges the Marked to endure the Chorus of their lineage and confront the sins of the past--shaping the tragic destiny of the Sunken World, one adventure at a time.',
        ],
    },
    gettingStarted: {
        title: 'GETTING STARTED',
        intro: "In Mythokahn, you and your friends play the crew of a starship exploring the mysteries of a weird universe. Within this framework, however, there are no limits to the characters you can play and stories you can tell. Will you join the Mythokahn Society in unearthing alien technology, or seek fame and fortune as a corporate mercenary? Perhaps you're a Xenowarden fighting to protect the ecology of new planets, a mind-reading mystic detective, or an android assassin with a magic sword trying to atone for a dark past. Whatever your mission, you and your team will need all your magic, weapons, and wits to make it through. But most of all, you'll need each other.",
        sections: [
            {
                title: "WHAT'S A ROLEPLAYING GAME?",
                boldLetter: 'B',
                paragraphs: [
                    "Before you can pick up your arc pistol and blast off toward adventure, there are some key things you need to know about running or playing in a Mythokahn game. If you're already experienced with roleplaying games, feel free to skip ahead to the next page.",
                    "Mythokahn is a tabletop adventure roleplaying game (RPG): an interactive story in which one player--the Game Master--sets the scene and presents challenges, while the other players each assume the role of a science fantasy hero and attempt to overcome those challenges. By responding to situations according to their characters' personalities and abilities, the players help to create the story's plot as the outcome of each scene (called an \"encounter\") leads into the next. Dice rolls combined with preassigned statistics add an element of chance and determine whether characters succeed or fail at the actions they attempt. You can think of an RPG as theater: the players are the actors, while the Game Master is the director. But you don't have to be a skilled actor or storyteller to play the game; just describe what you want your character to do, and let the Game Master and the rules do the rest!",
                ],
            },
            {
                title: 'The Players',
                paragraphs: [
                    "Before the game begins, players typically invent their own player characters' backgrounds and personalities. While it's possible to play multiple characters at once, it's generally the most fun to have one character per player, so players can really get into their roles. In addition to coming up with character concepts, players use the game's rules to build their characters' numerical statistics, which determine the characters' abilities, strengths, and weaknesses. Chapter 2 provides in-depth instructions for how to create a character, pointing you toward relevant rules in other chapters. One of the reasons this book is so big is that there are tons of optional rules to help you customize an infinite variety of characters!",
                    'During the game, the players describe the actions their characters take. Some players particularly enjoy play-acting (or "roleplaying") the game\'s events as if they were their characters, while others describe their characters\' actions as if narrating a story. Do whatever feels best!',
                    "Many in-game situations in Mythokahn have rules that govern how they're resolved. When a fight breaks out, for example, the rules in Chapter 8 explain how to attack, defend, move, and so on. All the rules players need to play Mythokahn can be found in this book.",
                ],
            },
            {
                title: 'The Game Master',
                paragraphs: [
                    'While the rest of the players must create their characters for a Mythokahn game, the Game Master (or GM) is in charge of the story and world. The Game Master is a player, but for the sake of simplicity, she is referred to in this book and other Mythokahn products as the Game Master or GM, whereas the other players are referred to simply as players. The Game Master needs to detail the situations she wants the players to experience as part of an overarching story, consider how the actions of the player characters (or PCs) might affect her plans, and understand the rules and statistics for the challenges they will face along the way.',
                    "Many Game Masters find it fun and convenient to run premade adventures, in which the game's story and mechanical preparation is largely complete. The Mythokahn Adventure Path line fills this role nicely. Other Game Masters enjoy preparing original material, and many use a blend of both methods. Either way, the rules in Chapter 11 help Game Masters figure out which characters or creatures are appropriate opponents for a given group of player characters, as well as how to adjudicate everything from zero gravity and environmental hazards to what sort of loot PCs should get as rewards for their accomplishments.",
                    "During the game, the players roll dice and use their player characters' statistics to determine how in-game actions are resolved. Much like a referee, the Game Master is the final arbiter of any action's success or failure, and she can always override the rules if she disagrees with an interpretation or feels a given rules interaction is breaking the mood.",
                ],
            },
            {
                title: 'Unlimited Adventure',
                paragraphs: [
                    'A roleplaying game such as Mythokahn can be played for as long as the Game Master has an ongoing story she enjoys exploring and advancing with her players. This means the game might last for a few hours, if the story is short and self-contained, or it might last several years. Each time the Game Master and players sit down to play, it\'s called a game session--most sessions last several hours. Games generally consist of several linked sessions that together form a complete story, called an "adventure." Short adventures that can be played in a single session are commonly referred to as "one-shots," while games that last many sessions or contain several linked but distinct adventures are called "campaigns."',
                ],
            },
        ],
    },
    whatsInThisBook: {
        title: "WHAT'S IN THIS BOOK?",
        paragraphs: [
            "This book contains all the information you need to play Mythokahn, whether you're a player or a Game Master. While some people may want to dive directly into the rules and character creation beginning with Chapter 2, others may want to first learn about Mythokahn's setting by perusing Chapter 12.",
            "For players making characters, Chapter 2 provides a step-by-step walk-through of the process that includes references to relevant chapters. Chapter 3 follows with information about the different core races from which you can choose, and Chapter 4 presents classes that determine your character's skills and abilities. Chapters 5-7 include information for further customizing your character's abilities and equipment, while Chapter 10 covers magic and spells for characters with a supernatural element. Feel free to peruse some or all of these sections before embarking on the character creation process. See the first step in Character Creation on page 14 for more details.",
            "Beyond information about character creation, this book also contains the rules you'll need to play the Mythokahn RPG. Tactical combat, movement, and related rules are an important part of Mythokahn, as is starship combat, and these can be found in Chapters 8 and 9. It's a good idea for players to review these chapters when learning how to play Mythokahn, and it's key for Game Masters to understand them so that gameplay and adjudication can flow smoothly.",
            "Game Masters should also review Chapter 11, which collects key GM rules such as Mythokahn's common environments, hazards like traps and poisons, instructions for building encounters and preparing and running games, and more. They'll also want to be deeply familiar with the setting presented in Chapter 12, and Game Masters familiar with the Pathfinder RPG and interested in bringing elements of that game into their Mythokahn adventures will want to review Chapter 13, which explains how to incorporate legacy material into Mythokahn.",
            'Besides this book, you need just a few things to play and run a Mythokahn game. Most importantly, you need a prepared Game Master and players with characters they\'ve created ahead of time. (Blank character sheets can be found in the back of this book and online at paizo.com.) You also need pencils and a set of polyhedral dice. Each die is referred to using a "d" followed by the number of sides it has (so a four-sided die is a d4). You need at least one d4, d6, d8, d10, d12, and d20, as well as a set of percentile dice ("d%") that generates a number from 1 to 100 (this can be simulated with two 10-sided dice). You also need a tactical battle map with 1-inch squares and a starship battle map with 1-inch hexagons, as well as tokens or miniatures to represent your characters and ships.',
            'Not sure where to start? Mythokahn Flip-Mat: Basic Terrain and Mythokahn Flip-Mat: Basic Starfield give you the maps you need to play, and you can find miniatures and cardstock pawns like the Mythokahn Core Rulebook Pawn Collection at paizo.com, along with dice sets and other gaming accessories.',
        ],
    },
    glossary: {
        title: 'SOME BASIC CONCEPTS',
        intro: "To make the best use of this book, you'll want to be familiar with several key terms and abbreviations. These are used throughout the book, and many are common to tabletop roleplaying in general. For a larger glossary, see page 512.",
        terms: [
            {
                name: '1d6, d20, etc.',
                description:
                    'These figures are abbreviations for die rolls and indicate which dice you roll to determine a variable number, such as the amount of damage a weapon deals. The first number tells you how many dice to roll, while the second number tells you the number of sides the die or dice must have; if there\'s no first number, just roll one die. For example, "roll 2d8" means that you must roll two eight-sided dice, and "roll a d20" means you must roll one 20-sided die. Occasionally, you may need to roll a d3; if you don\'t have a three-sided die, you can roll a d6 instead--treat a roll of 1 or 2 as a 1, a roll of 3 or 4 as a 2, and a roll of 5 or 6 as a 3.',
            },
            {
                name: 'Abbreviations',
                description:
                    "Mythokahn has many game terms that are typically expressed as abbreviations, including HP (Hit Points), SP (Stamina Points), and RP (Resolve Points). If you miss or forget what an abbreviation means, they're explained in the glossary starting on page 512.",
            },
            {
                name: 'Armor Class (AC)',
                description:
                    'This is a number representing how hard it is for an enemy to strike your character in combat. A character has two Armor Classes: Energy Armor Class (EAC) and Kinetic Armor Class (KAC).',
            },
            {
                name: 'Attack Roll',
                description:
                    "An attack roll is a d20 roll that represents your character's attempt to strike another creature in combat.",
            },
            {
                name: 'Check',
                description:
                    "A check is a d20 roll that may or may not be modified by your character's statistics or another value. The most common types are skill checks and ability checks (which determine whether you successfully perform a task), and initiative checks (which determine when you act in combat).",
            },
            {
                name: 'Combat',
                description:
                    'Typically, references to combat refer to tactical combat between individual characters, which takes place on a square-gridded battle map and is covered in depth in Chapter 8. Combat can instead refer to starship combat, which uses a hex map; you can find the details of that system in Chapter 9.',
            },
            {
                name: 'Creature',
                description:
                    'A creature is an active participant in the story or world. This includes player characters (PCs), nonplayer characters (NPCs), and monsters.',
            },
            {
                name: 'Difficulty Class (DC)',
                description:
                    'This is the target number a creature must meet or exceed when attempting a check in order to accomplish a given task.',
            },
            {
                name: 'Encounter',
                description:
                    "An encounter is a situation that presents characters with a challenge. This could be a roleplaying challenge where they need to get information, a physical battle, a trap or puzzle, or anything else that requires players to use their wits or their characters' statistics. Characters typically earn experience points for completing encounters.",
            },
            {
                name: 'Experience Points (XP)',
                description:
                    'Often just called "experience," this is a way of tracking your character\'s increasing expertise gained as a result of overcoming challenges. When characters earn enough experience points, they advance in level, or "level up" (see Leveling Up on page 26).',
            },
            {
                name: 'Game Master (GM)',
                description:
                    "The Game Master is the player who adjudicates the rules and controls the various elements of the Mythokahn story and world that the players explore. A GM's duty is to provide a fair and fun game--she wants the other players to ultimately succeed in their goals, but only after much heroic striving and danger.",
            },
            {
                name: 'Hit Points (HP)',
                description:
                    'Hit Points represent how badly hurt your character can be before they fall unconscious or begin to die. Unlike Stamina Points, which absorb the blunt force and minor scrapes of combat, losing Hit Points represents taking actual physical harm, flesh-wounds, or structural damage. Once your Hit Points reach 0, you fall unconscious and are dying, requiring immediate stabilizing care or Resolve Points to stay alive.',
            },
            {
                name: 'Stamina Points (SP)',
                description:
                    "Stamina Points represent your character's dynamic combat readiness, grit, and surface-level armor durability. They act as a protective buffer that absorbs incoming damage before your actual physical health (Hit Points) is threatened. Stamina Points are always lost first and are much easier to recover than Hit Points--requiring only a brief 10-minute rest and the expenditure of 1 Resolve Point.",
            },
            {
                name: 'Level',
                description:
                    "A level is an indication of relative power within the game. There are several types of levels. Class level is the number of levels of a specific class that a character has. Character level is the sum of all of the levels a character has in all of her classes. Level can also refer to a spell's level, an item's level, or another scaling mechanic that falls within the framework of the game's rules.",
            },
            {
                name: 'Modifier',
                description:
                    'A modifier is a number that is added to a roll such as an attack roll, saving throw, or skill check. It can be positive or negative.',
            },
            {
                name: 'Monster',
                description:
                    "A monster is a nonplayer character. In general, monsters are too strange or unintelligent to be player characters, or are prevented from being them for other reasons. A monster might be a player character's opponent or ally, or serve any other role.",
            },
            {
                name: 'Nonplayer Character (NPC)',
                description:
                    'A nonplayer character is controlled by the GM for the purpose of interacting with players and helping advance the story.',
            },
            {
                name: 'Player Character (PC)',
                description: 'This is a character controlled by a player.',
            },
            {
                name: 'Roleplaying',
                description:
                    'Describing a character\'s actions, often while play-acting from the perspective of the character, is referred to as roleplaying. When a player speaks or describes action from the perspective of a character, it is referred to as being "in character."',
            },
            {
                name: 'Round',
                description:
                    "In tactical combat, a round is a unit of time equal to 6 seconds in the game world with 12 Ticks per round; every character who is able to act gets a turn once per round. In starship combat, rounds consist of three phases of actions and don't correlate to a specific amount of time.",
            },
            {
                name: 'Saving Throw',
                description:
                    "A saving throw is a d20 roll representing your character's attempt to avoid or reduce some harmful effect.",
            },
            {
                name: 'Tier',
                description:
                    'Tier indicates scaling and is similar in meaning to "level"; it is used for computers and starships, as well as other elements.',
            },
        ],
    },
    overviewOfPlay: {
        title: 'OVERVIEW OF PLAY',
        intro: "Building a basic understanding of Mythokahn gameplay will help you absorb the game's mechanical details. The following are common aspects of Mythokahn play.",
        aspects: [
            {
                name: 'Roleplaying & Socializing',
                description:
                    'Anytime you are speaking for your character, describing their actions outside of combat, or engaging in the intricate battlefield of words, posture, and high-society intrigue, you are roleplaying and socializing. This is the heart of the storytelling game--whether you are haggling with a suspicious trader, planning a covert infiltration, or bargaining under the wet-canopy of primal swamps. These interpersonal encounters govern interactions where players must charm, interrogate, deceive, or negotiate. Success often relies on clever roleplay backed by skill checks like Bluff, Diplomacy, Intimidate, or Sense Motive. Game Masters encourage players to be creative and resourceful, but remember that actions and words carry consequences--a well-placed whisper can disarm a warlord, but insulting an excitable crime boss might quickly plunge the scene into a desperate fight.',
            },
            {
                name: 'Exploring',
                description:
                    "Mythokahn is primarily a space opera, and exploring and experiencing new worlds are key parts of the game. Exploration in Mythokahn might involve a single space station, a new and alien planet, a faraway solar system, or the vast reaches of space. It might involve any aspect of roleplaying, but it always involves the GM describing the new and exciting scenes the PCs uncover and with which they can interact. Cultures, environments, and other wonders and hazards vary wildly when PCs explore new places. The setting material found in Chapter 12 can help GMs describe the places the PCs venture, and the rules in Chapter 11 explain how to adjudicate the PCs' adventures in strange and hazardous places with regard to their statistics and abilities.",
            },
            {
                name: 'Fighting',
                description:
                    "When the PCs confront or are accosted by a creature or character, the game shifts to tactical combat. Tactical combat involves characters moving around a tactical battle map, attacking or using magic and other special abilities, and defending themselves from their enemies. In Mythokahn, attacking generally involves rolling a 20-sided die, adding modifiers to the result, and comparing the total to enemy statistics such as Armor Class to determine whether a target is hit. When their attacks hit, characters deal a variable amount of damage depending on their weapons and statistics. But of course, the enemy can do the same thing to them! Full details about Mythokahn's tactical rules can be found in Chapter 8.",
            },
        ],
    },
    exampleOfPlay: {
        title: 'EXAMPLE OF PLAY',
        cast: [
            {
                name: 'Crix',
                description:
                    'Human solarian, a self-obsessed reality-broadcasting star played by Jason',
                color: '#38bdf8',
            },
            {
                name: 'Kopupali',
                description:
                    'Damaya lashunta mechanic with her pet drone VV-R9 played by Rob',
                color: '#2dd4bf',
            },
            {
                name: 'Kostchek',
                description:
                    "Shirren envoy who's fond of grenades played by Judy",
                color: '#a7f3d0',
            },
            {
                name: 'Obozaya',
                description:
                    'Brooding vesk soldier, best friends with Petal, played by James',
                color: '#fb7185',
            },
            {
                name: 'Petal',
                description:
                    "Ysoki technomancer who's constantly tinkering, played by Amanda",
                color: '#facc15',
            },
        ],
        scenario:
            "The five heroes have accepted a contract from AbadarCorp to explore an ancient temple on a newly discovered world and bring back a mysterious machine that early surveying suggests lies in the temple's heart. They've also heard rumors that they might not be the only team trying to find the artifact...",
        dialogues: [
            {
                speaker: 'GM',
                text: "You're in a long, dark hallway, whose walls are covered in strange tentacle designs. At the far end is a door.",
                style: 'normal',
            },
            {
                speaker: 'Crix',
                text: 'I go in front so that the glow from my stellar weapon can illuminate the area.',
                style: 'normal',
            },
            {
                speaker: 'Petal',
                text: 'Uh, Crix? You do realize that some of us can see in the dark, right? Your light is basically a giant "come eat me" sign.',
                style: 'normal',
            },
            {
                speaker: 'Obozaya',
                text: "I'm the strongest warrior; the honor of going first is mine. I approach the door.",
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: 'As you get close, you see that the door has some sort of intricate locking mechanism made of spikes and gears.',
                style: 'normal',
            },
            {
                speaker: 'Obozaya',
                text: "There is no honor here. Only a coward's lock.",
                style: 'normal',
            },
            {
                speaker: 'Kopupali',
                text: "Here, Obo--I've got this. I study the lock and try to pick it.",
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: 'Sounds good. Attempt an Engineering check.',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: "Kopupali rolls a d20 and gets a 12. She adds her Engineering skill modifier, which is +9, for a total of 21. The GM consults his notes, which list the lock's Difficulty Class as DC 20, meaning that the result of Kopupali's check is high enough for her to open it.",
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: 'You manage to figure out a pattern in the runes and press three of them in order. As you do, the door slides back and to the side, opening into a new chamber.',
                style: 'normal',
            },
            {
                speaker: 'Obozaya',
                text: 'Now the honor is mine! I go inside.',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: 'The GM draws a large chamber on the battle map, with several alcoves and another doorway leading out.',
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: 'Obo, inside you see a 20-foot-tall chamber with a shadowy balcony halfway up. In the center is a statue that looks like a giant bird with tentacles instead of wings and three green gems for eyes. Sprawled on the ground near it is a humanoid corpse wearing modern armor. Do the rest of you enter the room?',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: "The players confer and decide to enter. The GM asks them to place miniatures on the battlemat to show where they're standing.",
                style: 'narrator',
            },
            {
                speaker: 'Kostchek',
                text: 'I study the corpse. Do I recognize anything?',
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: 'Attempt Life Science and Culture checks.',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: 'The Life Science check is to determine what kind of creature the corpse was, while the Culture check is to see if Kostchek recognizes its clothing or other cultural identifiers. Kostchek rolls a d20 for each check and adds her corresponding modifiers, for a total of 7 for Life Science--not very good--but a 23 for Culture. The GM decides she failed the first roll but succeeded at the second.',
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: 'Honestly, all mammals kind of look the same to you, but you can tell that this one was shot, and you recognize the symbol on its armor--it was a member of the Skyfire Legion.',
                style: 'normal',
            },
            {
                speaker: 'Kostchek',
                text: 'I tell the others. Think this is our competition?',
                style: 'normal',
            },
            {
                speaker: 'Petal',
                text: "Nah, Skyfires don't loot temples--they leave that for grunts like us. I investigate the statue.",
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: 'Attempt a Perception check.',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: "Petal rolls a d20 and gets a 12, then adds her Perception modifier of +3 to get 15. There's a magical trap on the statue that Petal could have noticed and thus avoided, but it has a Perception DC of 20, so she remains oblivious and triggers it. The trap is designed to go off the first time a creature touches it, with lightning bolts arcing from the statue's eyes, dealing 2d6 electricity damage to the creature triggering it. The GM rolls 2d6 and gets a total of 5, but the trap allows a Reflex saving throw for half damage--if Petal succeeds, she dodges out of the way and avoids the worst of the damage.",
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: 'When you touch the statue, its eye-gems light up and the room fills with a ghostly screech. Attempt a Reflex save.',
                style: 'normal',
            },
            { speaker: 'Petal', text: 'Oh geez! Not again!', style: 'normal' },
            {
                speaker: 'Narrator',
                text: "Petal rolls a d20 and gets a 6, then adds her Reflex save modifier of +3, for a total of 9--not enough to beat the trap's saving throw DC of 15, so she takes full damage.",
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: 'Green lightning blasts out of the crystals, knocking you across the room and making all your fur stand on end. You take 5 electricity damage.',
                style: 'normal',
            },
            {
                speaker: 'Kopupali',
                text: 'Nice hairdo, Ratty.',
                style: 'normal',
            },
            {
                speaker: 'Petal',
                text: 'Rude! Also, in my defense, the gems were shiny.',
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: 'You hear the sound of running feet coming from the opposite corridor. Suddenly half a dozen goblins wearing armored environment suits burst into the room!',
                style: 'normal',
            },
            {
                speaker: 'Petal',
                text: 'Goblins? Someone sent goblins to find the artifact?',
                style: 'normal',
            },
            {
                speaker: 'Kopupali',
                text: 'Hey, AbadarCorp sent a rat.',
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: 'Time to fight! Roll initiative checks.',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: "To determine the order of combat, each of the players rolls 4d6 and adds her initiative modifier, and the GM does the same for the goblins as a group. Now that they're in combat, their initiative check results determine the order in which the various participants can take actions until the end of the fight. The GM starts the first combat round with whoever has the highest initiative count and works his way down. Obozaya got an 18, Crix a 12, the goblins a 10, Kostchek an 8, Kopupali a 7, and Petal a 3.",
                style: 'narrator',
            },
            { speaker: 'GM', text: 'Obo, you go first.', style: 'normal' },
            {
                speaker: 'Obozaya',
                text: 'I click the safety off my autotarget rifle and blast the nearest goblin!',
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: "Obozaya rolls a d20 and gets a 13. She adds her +5 bonus to attacks with that weapon for a total of 18. Because her weapon shoots projectiles and deals piercing damage, it targets the goblin's Kinetic Armor Class, which in this case is 11. Since the attack roll's result is equal to or higher than the goblin's KAC, she hits! The GM tells Obo to roll for damage, so she rolls 1d6 and gets a 2 (the weapon's damage) and adds 3 from her weapon specialization, for a total of 5 damage.",
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: "Your bullet punches through the goblin's shoulder, but somehow it's still standing.",
                style: 'normal',
            },
            {
                speaker: 'Obozaya',
                text: 'Ahaha! First blood is mine!',
                style: 'normal',
            },
            { speaker: 'GM', text: "Crix, you're up!", style: 'normal' },
            {
                speaker: 'Crix',
                text: "Kopupali, make sure your drone's camera gets a good shot of me as I run forward and decapitate one of these evil goblins with my stellar blade! The fans are gonna love this.",
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: 'Crix counts out 5-foot squares on the battlemat between him and the nearest goblin. The fastest route is straight across 2 squares and then across 2 squares diagonally. Moving across a square costs 5 feet of movement, while diagonal movement costs 15 feet for every 2 squares, making his total movement 25 feet--still less than his maximum of 30 feet, meaning he can move all the way up to the goblin this round. He rolls a d20 to attack and gets a 5, then because it\'s a hand-to-hand (or "melee") weapon, he adds his base attack bonus of +3 and his Strength modifier of +3, for a total of 11--just barely enough to hit that goblin\'s KAC of 11! He rolls his weapon damage of 1d6 and again adds his Strength modifier and his bonus from weapon specialization, for a whopping total of 11 damage.',
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: "You slash through the goblin's armor like it's jelly! It looks surprised and then topples to the ground.",
                style: 'normal',
            },
            {
                speaker: 'Crix',
                text: 'I turn toward the camera and pose with my glowing golden blade, then whisper my tagline: "Good as gold!"',
                style: 'normal',
            },
            {
                speaker: 'GM',
                text: "Don't get too cocky, because now it's the goblins' turn. And since you've just established yourself as a threat, the biggest one's coming for you! Somehow it's gotten ahold of an oversized laser rifle, and it's taking aim.",
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: "The GM rolls an attack for the first goblin, using Crix's Energy Armor Class because it's a laser, and gets a natural 20--a critical hit! The GM rolls the normal damage dice twice--2d8 instead of 1d8, getting a 13--and adds 1d6 burn damage (for which he rolls a 2). Crix takes the 13 damage now and then takes the 2 burn damage each round until the fire is put out.",
                style: 'narrator',
            },
            {
                speaker: 'GM',
                text: "Crix, that laser hits you right in your perfect jaw. You take 15 damage, and the decorative flourishes on your armor melt and catch fire--you're going to take 2 more damage each subsequent round until you put it out. Are you still standing?",
                style: 'normal',
            },
            {
                speaker: 'Narrator',
                text: 'Crix checks his character sheet. He has 11 Stamina Points and 9 Hit Points. He subtracts the damage from his Stamina Points first, using up all 11, then subtracts the remaining 4 damage from his Hit Points, leaving him with 0 Stamina Points and 5 Hit Points.',
                style: 'narrator',
            },
            {
                speaker: 'Crix',
                text: 'Oof! Just barely. I scream "My face! My face! My beautiful face!"',
                style: 'normal',
            },
            {
                speaker: 'Kostchek',
                text: 'Hang in there, Crix--your fans need you!',
                style: 'normal',
            },
            {
                speaker: 'Crix',
                text: "Kostchek, if I don't make it... make sure my hair looks good...",
                style: 'normal',
            },
        ],
    },
}
