export interface ObsessionExample {
    title: string
    description: string
}

export interface PassionExample {
    title: string
    description: string
}

export interface PersonalityExample {
    title: string
    description: string
}

export interface StatDescription {
    range: string
    description: string
}

export const CHAPTER_THREE_INTRO = {
    chapter: 'CHAPTER THREE',
    title: 'CONCEPTION',
    summary: [
        'As you prepare to explore the occult underground, you need to examine three key questions: Who are you? What can you do? How can you change?',
    ],
    whoAreYou: {
        header: 'WHO ARE YOU?',
        paragraphs: [
            'You are a person who is turning away from the everyday to scratch deeper. You believe there are secrets that are worth learning. You are determined to discover them.',
            'You are not boring. You are an obsessed, passionate individual with a distinctive personality.',
        ],
    },
    yourObsession: {
        header: 'YOUR OBSESSION',
        paragraphs: [
            'You don\'t enter the occult underground unless you\'re obsessed with something. This goes beyond a quirky interest or minor hobby. Your obsession is what you live for, what defines your existence, what gives your life meaning. Pick carefully. You want something useful, but original. It should also be something simple to express. "Toughness" is a good obsession. "Getting really strong so I can beat people up" is a needless elaboration.',
            'There are rare exceptions. If you want to begin without an obsession and find one later on, talk to the GM about your idea.',
            "If you want to be an adept--someone who follows a school of magick--or want to become an adept later, your obsession should be closely tied to your magickal worldview. Only the terminally fascinated ever get good enough at magick to make it work. Check out the Adepts chapter beginning on p. 110 and see what brand of obsession turns your crank. (If you're playing a street-level campaign, your GM may want to keep adepts in the shadows for now. Ask her before reading the Adepts chapter.)",
            "If you want to be an avatar--someone who follows an archetype--you don't have to take a related obsession. Avatars do not necessarily internalize their chosen archetype into their worldview, though some do. But they should not be incompatible, either. Check out the Avatars chapter beginning on p. 168 and think about the symbolic path you want to walk on. (Again, street-level campaigns don't usually begin with you playing an avatar. Ask your GM about this before peeking at the Avatars chapter.)",
            'Write your obsession on the character sheet, along with a short summary of what it means to you. Examples follow.',
        ],
    },
}

export const OBSESSION_EXAMPLES: ObsessionExample[] = [
    {
        title: 'Breaking & Entering',
        description:
            "The violation of a person's home is an expression of power and daring that pumps you up. The secrets you find inside are just the whipped topping on the dessert of intrusion.",
    },
    {
        title: 'Egyptian Antiquities',
        description:
            'You not only have a large personal collection and a degree in archaeology, you compulsively track current artistic and design trends looking for ancient Egyptian influences.',
    },
    {
        title: 'Human Motivation',
        description:
            "You're fascinated by what makes people stubborn, what makes them give in, what makes them love and hate different things.",
    },
    {
        title: 'Knowing It All',
        description:
            'You want to accumulate all knowledge for yourself. You love the exchange of information, because you always wind up with more than you started with.',
    },
    {
        title: 'Music',
        description:
            'To connect with people on a deep level, you use the sister languages of melody, harmony, and tempo. You see music as a bridge between our separate worlds.',
    },
    {
        title: 'Physical Perfection',
        description:
            "You diet, stretch out every morning and evening, lift weights three times a week, and try to run ten miles or swim sixty laps at least as often. If you don't get your exercise, you can practically feel your body turning to putty.",
    },
    {
        title: 'Pleasure',
        description:
            'You tried S&M, B&D, LSD, PCP, and XTC--and then you tried them all again, only this time on a water slide. Too much fun is never enough for you.',
    },
    {
        title: 'Religion',
        description:
            'Your dedication to Roman Catholicism (or orthodox Judaism, or Zen Buddhism, or whatever you want) guides your every action and thought. You strive completely to live a Christ-like life (or to adhere to the laws of the Talmud, or to annihilate your ego, or ...).',
    },
    {
        title: 'Shadows',
        description:
            'You dwell in the margins, in both literal and metaphysical shadow. You lurk and you plot and you slip through society like a ghost.',
    },
    {
        title: 'Top Dog',
        description:
            'You want to be the quintessential alpha, the leader of the pack. In every situation, you must be dominant.',
    },
    {
        title: 'Toughness',
        description:
            "You are compelled to be the baddest mofo on the street. Guns, knives, bare fists--they're all props, all part of the killer mystique you anxiously seek.",
    },
]

export const ADEPT_OBSESSION_EXAMPLES: ObsessionExample[] = [
    {
        title: '(Bibliomancy) Self-help books',
        description:
            'They are the alchemical texts of the postmodern era, every sentence a recipe for transformation.',
    },
    {
        title: '(Cliomancy) Conspiracies',
        description:
            'You must learn the secret history behind history, and revel in the power it grants.',
    },
    {
        title: '(Dipsomancy) Binging',
        description:
            'Can you drink yourself so far down a hole that you actually emerge on some unglimpsed other side? Through force of will, you can transubstantiate a toxin into pure wisdom.',
    },
    {
        title: '(Entropomancy) Vansurfing',
        description:
            "There's nothing like riding on top of a big smoking Ford right down the damn interstate. The ocean is just the ocean; the highway is a metaphor.",
    },
    {
        title: '(Epideromancy) Blood Freedom',
        description:
            'Your blood is your sixth sense. You must release it so it may share in your experiences and take its secret knowledge into your heart.',
    },
    {
        title: '(Mechanomancy) Eccentric Genius',
        description:
            'You follow in the path of Tesla, a solitary explorer in the unknown future of human achievement. You do not seek to be understood--only respected.',
    },
    {
        title: '(Narco-Alchemy) Following the Dead',
        description:
            "They stopped touring when Jerry died, but you're beyond that now. You follow the true dead: souls and the wisdom they impart, the expanded reality you find in every blunt.",
    },
    {
        title: '(Personamancy) Mental Armor',
        description:
            'You have a vulnerable core of being you must protect at all times. You rely on social and magickal masks to hide your injured, mewling soul from a long-buried nightmare.',
    },
    {
        title: '(Plutomancy) The Price of Freedom',
        description:
            'You suspect that every idealist is a capitalist with good spin. You are a modern Diogenes, walking the world to look for the one who cannot be bought.',
    },
    {
        title: "(Pornomancy) Desire's Visage",
        description:
            'You believe that in orgasm, we mimic the true face of the Naked Goddess. You must catalog those features, cross-reference points of similarity, and build a composite image of Her.',
    },
    {
        title: '(Urbanomancy) Urban Renewal',
        description:
            'The dead hulks of abandoned buildings are abused children in your eyes. You believe if you can renew the city, the people renew themselves.',
    },
    {
        title: '(Videomancy) The Judges',
        description:
            'You know them all. Judge Judy. Judge Brown. Judge Wapner. They dispense wisdom and justice to the masses, Solomons for the media age. You must transcribe their teachings, systematize them, and synthesize the ultimate judgment passed on a passive audience.',
    },
]

export const YOUR_PASSIONS = {
    header: 'YOUR PASSIONS',
    paragraphs: [
        "You don't go through life like a car on an assembly line. You're volatile, spontaneous, and committed. The events in your life can have a profound effect on you. There's something that really scares you, something that ticks you off, and something that inspires you to action.",
        'These are the passions that rule your life. In a very real way, they\'re the foundation of all the "logical" and "rational" decisions you make as a human being. These are the hot buttons wired deep into your brain.',
        'You have three: a Fear stimulus, a Rage stimulus, and a Noble stimulus.',
        'Your passions cannot contradict your obsession. You are a coherent person.',
        "When you're in a situation that pushes one of your buttons, you go all spooky-intense. You can opt to either flip-flop or reroll a failed roll during that situation. You only get to do this once per session for each passion. If you're going to go buck wild, make sure it's worth it.",
        "The GM can shut you down. If you unleash a passion for bogus reasons and she calls you on it, you don't get to cut loose. Yet.",
    ],
    fearPassion: {
        header: 'THE FEAR PASSION',
        paragraphs: [
            "What do you fear the most? Pointy things? Looking weak in front of people you respect? Whatever it is, it's the thing that makes you run like a neck-stung chicken, the stink of panic erupting from your fevered skin.",
            'If you activate your fear passion, you can use the flip-flop or reroll to get away. Run fast. Bust down the locked door. But you cannot use it to attack--the thing you fear most has the most power over you.',
            'Your fear passion has a connection to your Madness Meters. These are mental stresses that record how messed-up you are in the head. There are five such tracks: Violence, Helplessness, The Unnatural, Isolation, and Self. Pick one that synchs up closest to your fear. Then if your fear rises up and smacks you, you have to make a stress check against the linked meter. Madness Meters are covered in the Madness chapter beginning on p. 64.',
        ],
        examples: [
            {
                title: '(Helplessness) Fire',
                description:
                    "Fire claimed your house, and with it your wardrobe, your record collection, not to mention all your photos and yearbooks. It's bad stuff, not just dangerous and painful but unpredictable as well.",
            },
            {
                title: '(Isolation) Foreigners',
                description:
                    "When you were overseas, you always knew they were talking about you behind your back, jabbering away in that weird monkey language. Now they're all around you, even in the streets of your home town.",
            },
            {
                title: '(Self) Temptation',
                description:
                    "You don't drink anymore. When you get drunk you do terrible things, so you don't drink. Much. No, not at all. In fact, you're careful to stay away from bars, restaurants, and that liquor store on Third and Main.",
            },
            {
                title: '(The Unnatural) Possession',
                description:
                    "You don't like to talk about the exorcism. You don't like to say the creature's name. You know it's still out there and calling it could bring it right back.",
            },
            {
                title: '(Violence) Dogs',
                description:
                    "You've got marks on you from the red jaws and white teeth. Even those barky little shit dogs make you nervous, and big beasts like a Doberman or Saint Bernard? Forget it.",
            },
            {
                title: '(Violence) Victimization',
                description:
                    "You weren't the one who got hurt, you were just the one they made talk. You tried to be tough, and that made it all your fault. Now you can't stand to see people get hurt. To you, watching the victim is worse than being the victim.",
            },
        ],
    },
    ragePassion: {
        header: 'THE RAGE PASSION',
        paragraphs: [
            'What makes you lash out in blind fury? Child abusers? People who have undeservedly been rewarded with the things you work so hard for but cannot obtain? Your rage passion is the thing you must destroy, surpass, or overcome, in whatever form or persona it manifests.',
            'If you activate your rage passion, you can use the flip-flop or reroll to lash out. You might fire a gun, swing a fist, or turn over the tables of the money-changers in the courtyard of the temple. You cannot use it to do some sort of skilled, careful work, like picking a lock or hacking a computer belonging to your enemy. You must lash out immediately, in all your volatile, beautiful, uncontrollable rage.',
        ],
        examples: [
            {
                title: 'Backchat',
                description:
                    'Is it too much to ask that people be polite? You understand someone who throws a punch at you, but a sarcastic loudmouth really gets your goat.',
            },
            {
                title: 'Enemy Drivers',
                description:
                    "You're an excellent driver. You wish all the bad drivers around you would just realize it, hang up their cell phones, and get the hell out of my way.",
            },
            {
                title: 'Laziness',
                description:
                    "When someone does a half-assed job, they're not just disrespecting their duties or their boss. They're flipping the bird to everyone who has to put up with their shoddy work. God help one of your employees if you catch her slacking.",
            },
            {
                title: 'Sleaze',
                description:
                    "Booze. Pornography. Foul language. Toilet humor. The country is swimming in filth, and no one's doing anything about it. It's time someone took a stand. Someday a real rain is gonna fall.",
            },
            {
                title: 'Stuck-up Assholes',
                description:
                    "Just because you didn't go to college and don't drive a Lexus doesn't mean those rich fucks get to look down at you. Goddamn snobs. Someone ought to take them down a notch.",
            },
            {
                title: 'Those Fat Cats in Washington',
                description:
                    'Democrats and Republicans are just the competing teams in the "Screw the Taxpayer" Super Bowl, brought to you live by the Army, the Post Office, and your local Police Department.',
            },
        ],
    },
    noblePassion: {
        header: 'THE NOBLE PASSION',
        paragraphs: [
            "What inspires you to be the very best person you can be? Relieving the worldwide burden of poverty? Getting the money for your grandmother's operation? Your noble passion is the thing that takes you higher. To avoid your fear, you might leave your friends in the lurch. To destroy your rage, you might lie, torture, and murder. But to pursue your noble goal, you would make sacrifices, risk your own life, and endure terrible suffering for the common good.",
            "If you activate your noble passion, you can use the flip-flop or reroll to take a selfless action that furthers your noble goal. You need to do it right away--this isn't a resource you can use to write a grant proposal. Bust the lock on the warehouse to feed the starving, drive fast to get the child to the hospital, persuade a soldier to let you into the refugee camp. This is a moment to define your highest self.",
        ],
        examples: [
            {
                title: 'Entertainment',
                description:
                    'How much better would the world be if people devoted as much effort to making one another happy as they do to getting rich or becoming powerful? You believe laughter is the best medicine--so if you cheer someone up now, the future takes care of itself.',
            },
            {
                title: 'Historical Preservation',
                description:
                    "If we can't learn from the past, we're doomed to repeat it, and all those who suffered did so in vain. Preserving our links to the past gives us a firm foundation to build a better future.",
            },
            {
                title: 'Landmine Removal',
                description:
                    "Landmines are deadly, indiscriminate, and a bitch to remove. You've seen their carnage firsthand and you're dedicated to removing them physically (by working as a minesweeper) and politically (through activism to get landmines banned).",
            },
            {
                title: 'One for All',
                description:
                    "Most people are crap, but you've made a tight bond with your friends. They're all right, and your loyalty to them is unshakeable.",
            },
            {
                title: 'Pedagogy',
                description:
                    'Education is the key to it all. Knowledge rinses away prejudice, eases misery, and exalts all that is good about the human condition. Educating others is your mission in life.',
            },
            {
                title: 'Protect the Elderly',
                description:
                    'Most old people have already had seven courses of misery and heartache in their lifetimes without an extra helping in the eleventh hour.',
            },
        ],
    },
}

export const YOUR_PERSONALITY = {
    header: 'YOUR PERSONALITY',
    paragraphs: [
        "Who the hell do you think you are? Are you a lover or a fighter? Capricorn or Leo? Harry Potter or Darth Maul? You need a quick way of summing up how you present yourself, because that's as much attention as most people are going to pay you. You could use a role model, like a Good Cop or a Reluctant Warrior. You could use a Zodiac profile, not because it's really when you were born but because millions of people read the damn things in the newspaper already and know what they mean. Or you could use a pop-culture figure, like Lancelot, Gatsby, or Joey from Friends. Pick a role and play it. You've already figured out the real you--this is the you that other people can relate to.",
    ],
    roleModels: [
        {
            title: 'The Good Cop',
            description:
                "You're tough but fair. You make a point to stay in regular contact with the people in your community, and you work hard to earn their trust. You want to do good, but sometimes the power you wield is frightening.",
        },
        {
            title: 'The Bad Cop',
            description:
                "You're the Pit Bull of society. Nobody wants you around their kids until danger strikes, and then they throw you at the problem and hope for the best. That's fine by you. You don't need approval--you just need a target.",
        },
        {
            title: 'The Reluctant Warrior',
            description:
                "You've trained yourself to be a top-notch fighter. You're a master of weapons. Your body is a deadly instrument. But you keep it all in reserve until the day you have to take a stand, because the way of the warrior is a private one.",
        },
        {
            title: 'The Weary Observer',
            description:
                "You've seen it all before. Nothing surprises you, except maybe genuine, selfless kindness. Nothing disappoints you, unless it's unqualified enthusiasm. Nothing impresses you, except a show of greater cynicism.",
        },
        {
            title: 'The Femme Fatale',
            description:
                "You're the trouble that every man's looking for, the sticky sweet they'll pay for later with cavities and heartache, but you just don't care--and they just can't resist. You get what you want, they get used up and trampled underfoot. Secretly, they like it just fine that way.",
        },
        {
            title: 'The Outside Agitator',
            description:
                "You've been marginalized, betrayed, and laughed at, but you've never been stopped for good. You know your cause is just. The Powers That Be may oppose you, but they can't afford to ignore you.",
        },
    ],
    zodiac: [
        {
            title: 'Aries',
            description:
                "You're courageous, powerful, straightforward, and incredibly egocentric. Everything's always about you, you, you. You'd make a good boxer.",
        },
        {
            title: 'Taurus',
            description:
                "You just keep plowing along without letting setbacks get you down. You generally get the job done, but you rarely pause to ask if it's worth doing. You'd make a good receptionist or cop.",
        },
        {
            title: 'Gemini',
            description:
                'You see both sides of every question and can quickly reach the facts. Unfortunately, you prefer Truth to facts--so you spend a lot of time debating with yourself. Gemini are often philosophy professors or strung-out druggies.',
        },
        {
            title: 'Cancer',
            description:
                "You're intuitive and sensitive, and your loyalty to the group is tremendous. This often sets you up for disappointment, if not outright betrayal. You'd be a swell mom, with a pack of sons who come by every weekend to check up on you.",
        },
        {
            title: 'Leo',
            description:
                "Leadership and authority are your strengths. Arrogance and an insatiable hunger for approval are your weaknesses. You need people to do things to. You'd make a good CEO or cult leader.",
        },
        {
            title: 'Virgo',
            description:
                "Wise, cautious and pure, you're efficient and hard to fool. Proving you're smarter is one of your favorite things in the whole world. Virgos make good lawyers, drama critics, art critics, book critics ... you get the picture.",
        },
        {
            title: 'Libra',
            description:
                'You believe what goes around, comes around. This makes it easy for you to shrug off failures and overcome setbacks. However, it also means you can be an ungrateful jerk.',
        },
        {
            title: 'Scorpio',
            description:
                "You're relentless. Your indomitable will scares people, but also fascinates them. Scorpios are known as great lovers and cruel ex-lovers. Scorpios are the most effective poets, pimps, and telemarketers.",
        },
        {
            title: 'Sagittarius',
            description:
                "You're more concerned with results than theories. You don't waste your time trying to control others, and you expect them to extend you the same courtesy. If you're not a drifter, you'll probably wind up as a freelance something or other.",
        },
        {
            title: 'Capricorn',
            description:
                "Versatile, patient, and subtle, you prefer to work slowly, adapting to changing circumstances but always building a power structure with yourself at the center. If someone crosses you today, you'll back down now and pay him back in a year. Capricorns make good spymasters and better snitches.",
        },
        {
            title: 'Aquarius',
            description:
                'You are reactive, perceptive, and good at keeping your cool. Skilled with deals and compromises, your friends often rely on you to smooth things over--until you decide you can sell them out for an advantage. Being willing to compromise often means you really stand for nothing.',
        },
        {
            title: 'Pisces',
            description:
                "Crisis brings out the best in you, because you're best at doing two things at once. In less stressful circumstances, this can make you look scatterbrained. You're good at any job that's 99% waiting and 1% sheer terror. Priests and hookers also tend to be Pisces.",
        },
    ],
    popCulture: [
        {
            title: 'Kane from Kung Fu',
            description:
                'You are a mystic and a philosopher, a rootless seeker after knowledge. Yet time and again the world pulls you back into itself. Someone needs help, and while you seek to expand your mind you also have to kick some ass.',
        },
        {
            title: 'Joe Pesci in Goodfellas',
            description:
                "You're the life of the party, everybody's good-time pal. But at the drop of a hat you rock and roll. You can turn your attitude on a dime to address the situation at hand, weaving confidently between friendship and violence like a bipolar skier. People want to be your friend because they're afraid to be your enemy.",
        },
        {
            title: 'Heather Donohue in The Blair Witch Project',
            description:
                "You may be bossy, but it's because you're the one with the plans and ideas. You never give up, even when you're scared and over your head, because ultimately you feel responsible for your followers.",
        },
        {
            title: 'Louise from Thelma and Louise',
            description:
                "You've spent a lot of time waiting to bust loose, and now that you have, no one's going to tell you what to do. You may be impulsive and headstrong, but you're willing to pay if that's the price of freedom.",
        },
        {
            title: 'Professor Snape from Harry Potter',
            description:
                "You have absolutely no problem being a jerk. You're surrounded by fools and inferiors who resent your intelligence. But you have no need to prove them wrong--you just do the hard jobs that have to get done while they quiver and quaver, and the hell with what anyone thinks.",
        },
        {
            title: 'Obi-Wan Kenobi from Star Wars',
            description:
                "You are the still, calm center around which chaos swirls. You share your wisdom where it's needed, but otherwise you keep your own counsel. You seek out people who need your help--not just to achieve an exterior goal, but an interior one as well.",
        },
    ],
}

export const WHAT_CAN_YOU_DO = {
    header: 'WHAT CAN YOU DO?',
    paragraphs: [
        "You rate yourself with four stats: Body, Speed, Mind, and Soul. Each stat is a number from 1-100, the higher the better. From 30-70 is the typical range of adult human ability, so if you want a stat higher or lower than that range, you'd better have a good reason to feed the GM.",
        'The number of points you have to divide among your stats depends on the kind of campaign you are creating a character for:\n* Street-level points: 220\n* Global-level points: 240\n* Cosmic-level points: 260',
    ],
    skillsIntro: [
        "With your stats in place, you pick skills: natural, learned, or unnatural abilities like Driving, Shooting Guns, Lying, or Seeing Auras. Each skill is assigned to a single stat. You use your stat levels as points to set your skills, and a given skill can't be higher than the stat that governs it. The more points you put into a stat, the more points you have available for the skills linked to that stat. It's a co-dependent relationship.",
    ],
    yourStatsIntro: [
        "You can read more about the four stats below. Divvy up your points when you're ready.",
        'But you\'re more than just numbers. Once you\'ve chosen your stats, add a descriptor to each one. This is a word or short phrase that characterizes the nature of your stat. A Soul stat of 65 might be "shoulder to cry on," while a Soul of 35 might be a "cold fish." Mind descriptors could range from "irrational" to "quotes encyclopedias." Speed descriptors might be "catches flies" or "all thumbs." Body descriptors might be "totally ripped abs" or "flabby."',
    ],
    body: {
        header: 'THE BODY STAT',
        description:
            'This is a measure of how healthy, strong, and generally fit you are. A fitness buff has a really high Body score. A strung-out alcoholic has a really low score. Body determines how hard it is to kill you.',
        levels: [
            {
                range: '10s',
                description:
                    "You're on death's door. You can't walk unassisted and require constant medical care.",
            },
            {
                range: '20s',
                description:
                    "You're very frail. You can manage maybe five shallow steps without taking a rest, but that's it.",
            },
            {
                range: '30s',
                description:
                    'You\'re sickly and weak. You breathe heavy after climbing a flight of stairs. Your muscle tone is best described as "suety."',
            },
            {
                range: '40s',
                description:
                    "You're either generally puny or a lard-ass, but not too bad.",
            },
            {
                range: '50s',
                description:
                    "You're average: you can wear a swimsuit without too much embarrassment and helping a friend move is no big effort.",
            },
            {
                range: '60s',
                description:
                    'You qualify as "brawny." You\'re always among the first picks at the company softball game.',
            },
            {
                range: '70s',
                description:
                    "As far as you're concerned, every bottle has a twist-off top. You can do one-handed chin-ups.",
            },
            {
                range: '80s',
                description:
                    'You had the potential to be a professional athlete. You move heavy furniture without effort. "Getting tired" is something that happens to other people.',
            },
            {
                range: '90s',
                description:
                    'Professional strongman level here: tearing phone books, lifting the front end of cars, bending metal bars, etc.',
            },
        ],
        wounds: {
            header: 'BODY AND WOUND POINTS',
            paragraphs: [
                'Wound points are a measure of how much damage you can take before dying the death of a small brown dog. Your initial score of wound points is equal to your Body score. Every time your Body score goes up through experience (but not through magick), your wound points increase too.',
                "If you hit 0 wound points, you're dead. If you hit 5, you're unconscious or in shock. You can read more about wounds and healing on p. 58.",
                "You do not keep track of your wound points. The GM does that in secret and tells you how you're feeling.",
            ],
        },
    },
    speed: {
        header: 'THE SPEED STAT',
        description:
            'This stat measures how physically quick and responsive you are. A race car driver probably has a high Speed stat, while a toll-booth attendant could have a low one. Wiggling through a tight space, trying not to slip on ice, or playing a computer game are all governed by your Speed.',
        levels: [
            {
                range: '10s',
                description:
                    "You're pretty much immobile, capable of only limited and tentative movements. People in the advanced stages of degenerative nerve disease fit into this category.",
            },
            {
                range: '20s',
                description:
                    "You can get around on your own, but you're still pathologically clumsy. You probably need canes or a walker.",
            },
            {
                range: '30s',
                description:
                    "You're a klutz: you routinely spill drinks (even when you're sober), walk into door frames, and trip over your own feet.",
            },
            {
                range: '40s',
                description:
                    'The low end of average. When you play darts, almost all your shots hit the board. If you drive a stick-shift, it rarely stalls due to incompetence.',
            },
            {
                range: '50s',
                description:
                    "You're normal. You can hit the bull's-eye at darts (sometimes), you can run a city block in a reasonable amount of time, and you can box-shuffle a deck of cards without playing 52 Pick-Up.",
            },
            {
                range: '60s',
                description:
                    "As a kid, you were the local champ at \"Bloody Knuckles\" (or Pac-Man, depending on your age and inclination). You can manage an impressive sprint when you want to, and if you're not a good dancer it's because you didn't care to try.",
            },
            {
                range: '70s',
                description:
                    'Your childhood nickname was "Flash," even if you kept your fingernails on all the time. You learned to juggle in about two minutes, just by watching someone do it. You can run a five-minute mile.',
            },
            {
                range: '80s',
                description:
                    'Your control of your body is nearly complete. You can beat carnival games of skill.',
            },
            {
                range: '90s',
                description:
                    'Your grace and dexterity are incredible. With training, you could compete at the Olympic level.',
            },
        ],
    },
    mind: {
        header: 'THE MIND STAT',
        description:
            "Steven Hawking has a really high Mind score. Most people who appear on Maury Povich don't. It governs how quickly you think, and how good you are at examining an idea from all sides. It's also how mentally tough you are. When things go south in the occult underground, people lose their marbles. With a high Mind stat, you've got a much bigger sack of marbles you can lose.",
        levels: [
            {
                range: '10s',
                description:
                    'You are a clinical moron requiring institutional care.',
            },
            {
                range: '20s',
                description:
                    "You're mentally retarded, but capable of independent living with frequent oversight.",
            },
            {
                range: '30s',
                description:
                    "You've got an IQ around 60. You can read (slowly) and write (poorly), but long division is pushing it.",
            },
            {
                range: '40s',
                description:
                    "You're no genius, but you can answer the occasional riddle on Jeopardy and remember to phrase it as a question.",
            },
            {
                range: '50s',
                description:
                    "You're average. You can balance a checkbook and you're fairly well-informed on subjects that interest you or employ you (sports, finance, Greek history, etc.).",
            },
            {
                range: '60s',
                description:
                    "You do crosswords in ink. You sometimes complete other people's sentences for them.",
            },
            {
                range: '70s',
                description:
                    'If you wanted to, you could get into Mensa. Whenever you took standardized intelligence tests, you scored in the top 5%. Even if you have little formal education, you retain information well and remember easily.',
            },
            {
                range: '80s',
                description:
                    "You're a genius, with an IQ of 150+. It takes you about ten minutes to do the New York Times Sunday crossword--less if you really push yourself.",
            },
            {
                range: '90s',
                description:
                    "You're capable of lightning-fast inductions and deductions that look like ESP to average minds.",
            },
        ],
        madness: {
            header: 'MIND AND MADNESS METERS',
            paragraphs: [
                "When you created your fear passion, you linked it to one of the five madness meters. These measure how close you are to going crazy, freaking out, freezing like a headlighted deer, blowing your brains out, or running into the night howling like a wolf. These things happen when you start talking with demons, melting your face to win friends, and exorcising the supernatural resonance of a sex crime. It's tough stuff, and your Mind stat is all that stands between you and going completely gonzo batshit.",
                'But why go crazy if you already live there? If you\'ve had some heavy trauma in your life, you can go ahead and start using those madness meters right now. You need to read through the Madness chapter (p. 64) first, but if it sounds like a good idea then go right ahead, freak boy. You can put up to three "failed" notches onto your madness meters, total. For each one you take, you can also take a "hardened" notch as well. They don\'t have to be on the same meters--if you\'re going to be crazy, be your own special kind of crazy. And if you want more than three of each, talk to your GM. Remember to wear clothes.',
                'One more thing. If you are an adept, you have to take one failed and one hardened notch in the Unnatural meter. (This is in addition to any other notches you take.) Play with fire, get burned.',
            ],
        },
    },
    soul: {
        header: 'THE SOUL STAT',
        description:
            "Do you care about anything? If so, that's your Soul stat working. Emotions, nonverbal skills, social interaction, and magick are all governed by Soul. If you want to seduce people, sell cars, make a speech, or turn your will into reality, go with the Soul.",
        levels: [
            {
                range: '10s',
                description:
                    "You're emotionally stunted and almost incapable of forming emotional attachments.",
            },
            {
                range: '20s',
                description:
                    "You're congenitally crude, uncultured, and crass. Any time you dress acceptably or do the polite thing, it's completely accidental.",
            },
            {
                range: '30s',
                description:
                    "You're an uncouth slob with all the sensitivity of a toilet seat.",
            },
            {
                range: '40s',
                description:
                    "You're at the low end of average in the personality department. Unless you're such a nebbish that no one notices you at all, you make people uncomfortable sometimes with your boorish comments and rude jokes, but you can get along. At least one person in your life secretly despises you.",
            },
            {
                range: '50s',
                description:
                    "You're average. You at least know enough to be uncomfortable in a delicate situation.",
            },
            {
                range: '60s',
                description:
                    "You're unusually sensitive. If you turn this towards supernatural matters, you probably have a general feeling of the unseen powers in the world around you. If you turn it towards human society, you're probably empathetic and likeable.",
            },
            {
                range: '70s',
                description:
                    'At this level, those who pay attention to the spirit world get indistinct feelings about certain objects, areas, and people. Those who turn their perceptions to their fellow humans always seem to say and do the right thing.',
            },
            {
                range: '80s',
                description:
                    "Emotional energy and supernatural energy are both quite perceptible to you, and your own emotions are pretty easy to detect if you're not bothering to conceal them. If you turn your mind to politics and manipulation, you could be a state senator within a decade or so.",
            },
            {
                range: '90s',
                description:
                    'You can learn almost as much from your "extra" senses as you do from the normal five.',
            },
        ],
        adeptsAvatars: {
            header: 'SOUL AND ADEPTS & AVATARS',
            paragraphs: [
                "If you're an adept or an avatar, your Soul stat matters big time. Soul governs the Magick skill of adepts and the Avatar skill of avatars. Don't slack on spending the points here, if you want to do more than pull rabbits from hats.",
            ],
        },
    },
}

export const YOUR_SKILLS = {
    header: 'YOUR SKILLS',
    paragraphs: [
        "Skills are narrow applications of stats. You can be a huge, strong guy, but if you've never been in a fight or got trained to throw a punch, a lot of people can clean your clock.",
        'Skills work on a percentile basis--from 1-99. You roll percentile dice and compare the result to your skill. How this works depends on the situation, since you make one of three different kinds of skill checks.',
        'For minor skill checks, you need a 15% or higher skill rating for an automatic success--no dice needed. These are situations where you have plenty of time and no risk, like taking a photograph of your house or reading up on Greek history.',
        "Higher skill levels are important for significant skill checks. These happen when you aren't in an intense situation such as combat, but there's still some pressure on you or what you're doing has a high element of uncertainty. Spending a day hacking an unfamiliar operating system, keeping an eye on your husband in a big crowd, or studying for a weekly test could qualify. For these tasks, you have a strong success if you roll under your skill level. If you fail the roll, you get a weak success if that roll is still under the related stat. You only fail completely if you roll above your stat.",
        "Major skill checks are the big ones, and in the occult underground they happen all the time. All combat rolls are major checks, as are any actions you attempt under stress and risk. If it really matters, it's a major check.",
        'There is a limit to how high your starting skill ratings can be. The limit depends on which kind of campaign you are going to play:\n* Street-level maximum: 55%\n* Global-level maximum: 70%\n* Cosmic-level maximum: 85%',
        'If you have a good reason for a higher starting skill than allowed, you can ask the GM for approval. But starting with a single skill too high cripples your other skills within that stat.',
        "There's no comprehensive skill list. You can pretty much define any skill you want, but the GM has to okay it first. Lots of examples follow.",
        'One rule: Your skill number can never exceed its governing stat. If you have Body 30, no way are you going to be able to handle the training to get Boxing at 45%.',
    ],
    buyingSkills: {
        header: 'BUYING SKILLS',
        paragraphs: [
            "As with stats, you have a certain amount of points to spend on skills. But unlike stats, there is no fixed list. You can take as many or as few different skills as you like. It's better to take a few skills at higher scores than lots of skills at lower scores.",
            'The amount of points you have to spend on skills is based on the stat that governs those skills, because every skill is tied to a single stat. If you have a Body of 60, that gives you 60 points to spend on Body-based skills.',
            'You also get some bonus points you can distribute among your skills regardless of which stat they are tied to. These bonus points are based on the kind of campaign you are creating a character for:\n* Street-level bonus points: 15\n* Global-level bonus points: 70\n* Cosmic-level bonus points: 125',
        ],
    },
    notesOnSkills: {
        header: 'NOTES ON SKILLS',
    },
    freeSkills: {
        header: 'FREE SKILLS',
        paragraphs: [
            'Before you spend any points on skills, you get some free skills per stat right off the bat. All of these begin at 15% except for Initiative, which starts at half your Speed score. You can use some of your points to improve them, or just let them be and spend the points on something else. The free skills you can take are discussed with each stat section in the following pages. As a quick reference, the free skills are:\n* Body: General Athletics, Struggle\n* Speed: Dodge, Driving, Initiative\n* Mind: General Education, Notice, Conceal\n* Soul: Charm, Lying',
            "What if you grew up someplace without cars? Replace Driving with Horseback Riding or Sprinting or whatever you did to get around. You can replace any free skill with a similar skill appropriate to your background, but only if your GM gives you the thumbs-up. Don't try using this flexibility to turn every free skill into Pistol Packing Mofo, though. That's a loser maneuver.",
        ],
    },
    skillNames: {
        header: 'SKILL NAMES',
        paragraphs: [
            "You can call your skills whatever you want. Rename the free skills if you like. Instead of Struggle, you could use Take 'Em Down Street-Style, or make boring old Driving into Reckless Driving.",
        ],
    },
    skillPenumbras: {
        header: 'SKILL PENUMBRAS',
        paragraphs: [
            "A skill is more than a direct action. It's also the knowledge you have related to that skill. This area of knowledge around a skill is the penumbra. Your Firearms skill lets you shoot guns, but it's also the skill you use for knowledge about firearms: what the gun laws are in your area, who sells guns on the black market, how much a gun is worth, and so on. The penumbra is abstract knowledge, it's knowledge of people with similar skills and interests, and so on.",
            "Got a skill in Egyptology? The skill's penumbra means you know about current Egyptian antiquities exhibits touring the country's museums, or who can figure out how old that mummy in your basement is, or where to sell stolen grave goods. It's all right there in that one skill.",
            'The higher your skill, the wider your penumbra. Someone with a Firearms skill of 30 is unlikely to know any arms smugglers. Someone with an Egyptology of 70 is on a first-name basis with nationally recognized experts in the field.',
        ],
    },
    obsessionSkill: {
        header: 'OBSESSION SKILL',
        paragraphs: [
            "Your obsession isn't just what drives you. It also governs what you're good at. Pick one of your skills as your obsession skill. It's gotta be related to your obsession. Put a star next to that skill. Every time you make a roll on your obsession skill, you can choose to flip-flop the roll. You only get one obsession skill, and never get another, and can't change unless you somehow change your obsession--so pick carefully.",
            "If you're an adept, your school of magick must be your obsession skill.",
        ],
    },
}

export const BODY_SKILLS = {
    header: 'THE BODY SKILLS',
    intro: 'The skills governed by your Body stat are anything you do with strength or endurance. It covers practices that are physically taxing or that require training and muscle memory, like the Martial Arts skill. Body can also govern inborn physical traits like "gorgeous" or "freakishly tall."\nYour free Body skills are General Athletics and Struggle. The first is any basic physical activity--running, jumping, throwing balls or rocks. The second is fighting without guns, using your fists, knives, baseball bats, etc.',
    generalAthletics: {
        header: 'FREE BODY SKILL: GENERAL ATHLETICS',
        text: "General Athletics 15%. Swimming, catching, hitting--all that stuff you spend some time doing as a kid, including organized sports. This is a poor substitute for specialization, though. If you're playing dollar-a-point volleyball against someone with a Volleyball skill, you have to make a significant skill check. If the winner gets the loser's car, it's a major check.",
        levels: [
            {
                range: '10s',
                description:
                    'You can hit a fly ball--sometimes. With a lot of huffing and puffing you can scale a ten foot fence.',
            },
            {
                range: '20s',
                description:
                    'This is about average for someone with an inactive lifestyle. You can hit an overhand pitch--sometimes. Your golf game hovers around the bad side of par.',
            },
            {
                range: '30s',
                description:
                    'This is about average for someone with an active lifestyle. You can sink free throws predictably. You can run a mile and not be exhausted at the end.',
            },
            {
                range: '40s',
                description:
                    'This level of skill is appropriate for someone with a very active lifestyle. Teenagers down at the schoolyard try to get you to play basketball on their team. You could outrun attack dogs with a little luck or a head start.',
            },
            {
                range: '50s',
                description:
                    "If you're on the company softball team, you pitch and bat clean-up. You get a lot of spikes playing volleyball and can sometimes slam-dunk a basketball.",
            },
            {
                range: '60s',
                description:
                    'You could play AAA baseball, or possibly be a minor pro in a less-lucrative sport like ice skating or horse racing.',
            },
            {
                range: '70s',
                description:
                    "You could be on a professional baseball, basketball, or football team. You'd spend a lot of time on the bench, but you'd be a pampered, well-paid pro.",
            },
            {
                range: '80s',
                description:
                    'You could be a top professional athlete--a Brett Favre or Tiger Woods.',
            },
        ],
    },
    struggle: {
        header: 'FREE BODY SKILL: STRUGGLE',
        text: "Struggle 15%. When you have to put the hurt on someone, this is how you do it. Even if you don't know Lotus Form from Lotus Notes, you can try to dodge, throw haymakers, pinch, spit, and bite. Besides, you might get lucky and roll that 01, right? If you want a martial-arts skill such as Tae Kwon Do or Savate, that's what Struggle becomes.\nIf you make Struggle your obsession skill--calling it Martial Arts or Big Brawl or whatever--then you get Cherries. These are special effects triggered whenever you roll a successful match (such as 11, 33, or 66) on your hand-to-hand attack. For a list of Cherries, see pp. 55-56.",
        levels: [
            {
                range: '10s',
                description:
                    'Your combat skills are pretty much limited to slapping, shin kicks, and hair pulling.',
            },
            {
                range: '20s',
                description:
                    'This is about right for someone who grew up in a nasty neighborhood but who has outgrown weekly fisticuffs.',
            },
            {
                range: '30s',
                description:
                    "You're a skilled fighter. Nothing really impressive, but you're the equal of the average unarmed mugger.",
            },
            {
                range: '40s',
                description:
                    'Which nickname do you prefer, "Crusher" or "Lightning"? If you\'ve studied the martial arts, you may have your black belt.',
            },
            {
                range: '50s',
                description:
                    "If you don't pound on people for a living, you could. Your punches can break ribs and pop jawbones.",
            },
            {
                range: '60s',
                description:
                    "You're a match for two average opponents, even if they've got knives.",
            },
            {
                range: '70s',
                description:
                    'You could go toe-to-toe with most professional boxers.',
            },
            {
                range: '80s',
                description: 'Your body is a finely tuned killing machine.',
            },
        ],
    },
    examples: [
        {
            title: 'Distracting Physique',
            description:
                "There's something about your body that just draws stares. Maybe you're almost inhumanly beautiful. Or maybe you have a gigantic goiter on your neck, a filmed-over eye, or one arm is a foot longer than the other. In any event, whenever someone sees you for the first time, you can make a Distracting Physique roll. If you succeed, the viewer is freaked out and is at -10% to all skills until you leave his presence. Unfortunately, this only works once per target--and it works on your allies as well as your enemies.",
        },
        {
            title: 'Hold Your Breath',
            description:
                'You can hold your breath a freakishly long time. Normally a person can hold their breath for a number of seconds equal to their Body score. Then they have to breathe. Not you; you can hold your breath for an extra second for each point you put in this skill.',
        },
        {
            title: 'Hold Your Liquor',
            description:
                "Normally, people take penalties for sucking down booze like a dissipated writer; some people with iron guts can imbibe like William Faulkner and show no appreciable effects. At that point where an unskilled drinker would start taking penalties, the GM rolls this skill for you. If the roll succeeds, you don't take the penalty. If it fails, you still do--but you don't know it until you try to make a roll on your own. You cannot negate the effects of more than four drinks within a six-hour period.",
        },
        {
            title: 'Large And Hard To Move',
            description:
                "You've got a low center of gravity, so you're hard to knock off your feet. Any attack or effect that would knock you down only does so if the person who rolled for it rolled over your Large And Hard To Move skill. (Note that you can also be Small And Hard To Move; ever try to push over someone who weighs 140 pounds and is only four feet tall?)",
        },
    ],
    diy: 'Here are some examples of Body skills you might make up for yourself in consultation with the GM: Climbing, Boxing, Weight Lifting, Work Without Rest, Marathon Running, Football, Basketball, Judo, Swimming, Enduring Torture.',
}

export const SPEED_SKILLS = {
    header: 'THE SPEED SKILLS',
    intro: 'These cover reaction time, aim, and coordination--skills governed by your sense of where your body is. There is some overlap with Body; this is because a lot of sports and other activities have a reflex component and a physical-training aspect. If in doubt, ask your GM for a decision. (If you have Speed 50 and Body 40, you can still probably get away with having a Tennis skill at 45% if you really want it and your GM says okay. If you had Body 30, it might be a different matter.)',
    dodge: {
        header: 'FREE SPEED SKILL: DODGE',
        text: "Dodge 15%. People have natural flinch impulses when lunged at or startled. This dodge score represents that reflex. It's also your ability to avoid getting hurt in combat. If you just use your Dodge skill instead of fighting or doing anything else, it's your chance to hunker down and not get smacked.",
        levels: [
            {
                range: '10s',
                description:
                    "You can barely get out of the way of your own feet when you're dancing.",
            },
            {
                range: '20s',
                description: 'You can dodge a single falling object.',
            },
            {
                range: '30s',
                description:
                    'You have an okay--not good--chance of avoiding being hit by a speeding car.',
            },
            {
                range: '40s',
                description:
                    'The other kids never liked playing tag with you--you were too good.',
            },
            {
                range: '50s',
                description:
                    'If you work at a high-risk job (firefighting, police work), your co-workers probably call you "Cat" and make jokes about your nine lives.',
            },
            {
                range: '60s',
                description:
                    "You're darn near impossible to hit or kick when you put your mind to it.",
            },
            {
                range: '70s',
                description:
                    'People who try to shoot at you tend to get unnerved by your uncanny ability to not be where the bullets go.',
            },
            { range: '80s', description: 'Two words: Jackie Chan.' },
        ],
    },
    driving: {
        header: 'FREE SPEED SKILL: DRIVING',
        text: "Driving 15%. This is your chance to drive safely in a tense situation--controlling a skid, swerving around a pedestrian, or stopping before you drive off a cliff. You don't have to roll for parallel parking unless someone is shooting at you or you're trying to do it at 70 mph.",
        levels: [
            {
                range: '10s',
                description:
                    "You are a bad driver. You either go too fast when it isn't safe or you crawl along at ten miles below the speed limit.",
            },
            {
                range: '20s',
                description:
                    "You're an average driver: you still get caught in traffic jams, but you know enough to pump the brakes on ice.",
            },
            {
                range: '30s',
                description:
                    'This is a good level for a professional driver, like a cabbie or a trucker. Not a professional with an outstanding record for safety, but a professional.',
            },
            {
                range: '40s',
                description:
                    'You actually are as good behind the wheel as the standard jerk in a Trans Am thinks he is.',
            },
            {
                range: '50s',
                description:
                    "Your car could pop up on the two driver's-side wheels and you'd have a good chance of bringing it back down safely.",
            },
            {
                range: '60s',
                description:
                    'This is a good level for a professional stunt driver or an adequate race car driver.',
            },
            {
                range: '70s',
                description: "You're an honorary Duke of Hazzard.",
            },
            {
                range: '80s',
                description:
                    'You could be a strong competitor on the stock-car circuit.',
            },
        ],
    },
    initiative: {
        header: 'FREE SPEED SKILL: INITIATIVE',
        text: 'Initiative. When danger strikes, some people stand around slack jawed, while others instantly leap for safety. Initiative is a measure of how quickly (if not how well) you respond when someone tries to shoot you, grab you, or cave in your head with a 2x4 plank.\nYour Initiative score is equal to half your Speed. In a combat situation, you have a choice. You can either roll for initiative and hope to get a result under your Speed stat, or you can just go on your Initiative score as it is.\nYou can improve this skill normally, either by buying it up during character generation, or by improving it later with experience.',
        levels: [
            { range: '10s', description: 'Wha?' },
            {
                range: '20s',
                description:
                    'Your first instinct when threatened is to frown angrily.',
            },
            {
                range: '30s',
                description: "You're fairly alert to troubles around you.",
            },
            {
                range: '40s',
                description:
                    'Your jittery nerves pay off when the chips are down.',
            },
            {
                range: '50s',
                description:
                    'This is the level that separates "fast" from "goddamn fast."',
            },
            {
                range: '60s',
                description: "You've got the combat smarts of Doc Holliday.",
            },
            { range: '70s', description: 'Miyamoto Musashi reborn.' },
            {
                range: '80s',
                description:
                    'The only rational explanation is a sixth sense for danger.',
            },
        ],
    },
    examples: [
        {
            title: 'Do Two Things At Once',
            description:
                "You're adept at splitting your attention without halving it. As a consequence, whenever you're successful at a Speed-based skill, and your roll was lower than your Do Two Things At Once skill, you can do something different at the same time (as long as the two actions aren't mutually exclusive). For instance, you can shoot your gun and kick someone in the same round, if your Firearms roll was low enough. Or you can yank the parachute out of your enemy's hands and pull the cord at the same time. However, the second action fails if the roll is higher than the relevant skill or if it's higher than your Do Two Things At Once skill.",
        },
        {
            title: 'Fast Draw',
            description:
                "You're real good at getting a weapon ready real fast. Normally it takes an action to draw a weapon; however, if your initiative roll (or skill) is under your Fast Draw skill, you can draw your weapon and attack with it immediately.",
        },
        {
            title: 'Snatch',
            description:
                "This is the skill of grabbing things out of people's hands or pockets before they can react. This is not the same as picking a pocket; the victim is immediately going to know what you've done. However, there's not a lot he can do about it. One limit to the Snatch skill is its use in combat; if you try to snatch a gun or knife out of someone's hand, you have to not only roll under your Snatch skill, but above the target's relevant skill (Handguns or Knife Fighting or whatever). This is only for disarming someone with a drawn weapon; it doesn't apply to weapons still in their holsters, which can be yanked with a simple Snatch roll.",
        },
        {
            title: 'Squirrelly Reflexes',
            description:
                "You're just an intrinsically jumpy, paranoid person. When a fight starts, your first instinct is to make like a squirrel--grab your nuts and run. Consequently, when you're making an initiative roll, you can flip-flop it if the roll is lower than your Squirrelly Reflexes skill. You can do this even if the result would then be higher than your skill level (but still under your Speed). For example, if you have Squirrelly Reflexes 30% and you roll a 24 on initiative, you can make it into a 42.",
        },
    ],
    diy: 'Here are some examples of Speed skills you might make up for yourself in consultation with the GM: Billiards, Ping Pong, Firearms, Darts, Sleight of Hand, Picking Pockets, Moving Silently, Sprinting, Tennis, Juggling, Horseback Riding.',
}

export const MIND_SKILLS = {
    header: 'THE MIND SKILLS',
    intro: 'Your basic book learning, plus logic and reason. If a skill requires alertness, perception, quick wits, and generally being-on-the-ball, it may be a Mind skill.',
    conceal: {
        header: 'FREE MIND SKILL: CONCEAL',
        text: "Conceal 15%. You can hide physical objects, including yourself or another person. This covers hiding a gun inside a chair, not hiding money in an offshore bank account. If you're hiding a person, Conceal only works as long as you're not moving.",
        levels: [
            {
                range: '10s',
                description:
                    'You never really understood the concept of "Hide and Go Seek."',
            },
            {
                range: '20s',
                description:
                    'Your hiding options tend towards "under the bed" and "in the underwear drawer."',
            },
            {
                range: '30s',
                description: "You've purloined your share of letters.",
            },
            {
                range: '40s',
                description:
                    'You can outwit the standard jealous spouse or suspicious parent.',
            },
            {
                range: '50s',
                description: 'You could be a professional smuggler.',
            },
            {
                range: '60s',
                description:
                    "You could be a professional smuggler who's never done jail time.",
            },
            {
                range: '70s',
                description:
                    'Misdirection, disguise, and subtlety are only the most blatant tools in your arsenal of concealment.',
            },
            { range: '80s', description: 'You are ninja. You own the night.' },
        ],
    },
    generalEducation: {
        header: 'FREE MIND SKILL: GENERAL EDUCATION',
        text: 'General Education 15%. It is difficult to get through life without learning something in school. 15% is the low end of average. 25% would be enough to put you on the honor roll, while 50% probably represents a college degree and some postgraduate work. If you do have a skill indicating a college degree or substantial professional training, you can change General Education to Philosophy, Medicine, Eastern European History, or whatever other academic or professional knowledge you specialize in; its penumbra still serves for general knowledge checks.',
        levels: [
            {
                range: '10s',
                description:
                    'If you graduated high school, you did so with an unimpressive C average.',
            },
            {
                range: '20s',
                description:
                    'You were a good student and probably finished college.',
            },
            {
                range: '30s',
                description: 'You graduated from college with honors.',
            },
            {
                range: '40s',
                description: "You probably have a master's degree.",
            },
            {
                range: '50s',
                description:
                    "You either have a terminal degree (Ph.D., M.D., M.F.A.) or multiple master's degrees.",
            },
            {
                range: '60s',
                description:
                    'You are an acknowledged expert in your area of study.',
            },
            {
                range: '70s',
                description:
                    'You are internationally known in your area of specialization. You can demand high fees as a consultant.',
            },
            {
                range: '80s',
                description:
                    'If lay people are aware of your field, they know your name. You appear in documentaries and Newsweek.',
            },
        ],
    },
    notice: {
        header: 'FREE MIND SKILL: NOTICE',
        text: 'Notice 15%. See that? Probably not. Most people live in a haze of self-absorption, but sometimes we pick up on things that stand out: a cute puppy, a brand new car in a bad neighborhood, the glint of a telescopic sight moments before the sniper plants a bullet in your brain, that sort of thing. Some people notice more than others. Police detectives tend to have a Notice skill of 40% or higher.',
        levels: [
            {
                range: '10s',
                description:
                    "You notice the obvious, most of the time, but you're easily distracted.",
            },
            {
                range: '20s',
                description:
                    "You're about average: if someone drops a shiny dime on the sidewalk, you at least see it.",
            },
            {
                range: '30s',
                description:
                    "You're pretty sharp: you can spy a toupee or dye job at twenty paces, and your typing is always free of typos.",
            },
            {
                range: '40s',
                description:
                    "You're remarkably perceptive: this level is typical of police detectives, forensic pathologists, and archaeologists.",
            },
            {
                range: '50s',
                description:
                    "You notice even tiny details--the one book that's upside-down in a shelf, incongruous scents, a previously locked door that's now open a crack.",
            },
            {
                range: '60s',
                description:
                    'You can hear a whisper from twenty feet away on a still night, or read a newspaper by starlight.',
            },
            {
                range: '70s',
                description: 'You could trail a cat through a dark alley.',
            },
            {
                range: '80s',
                description: 'Like Sherlock Holmes, no detail escapes you.',
            },
        ],
    },
    examples: [
        {
            title: 'Authority',
            description:
                "For whatever reason, you are in a position to tell people to do things and have them get done. This is the requisite skill for people who want to play cops, mob bosses, bishops and other people who have a power structure backing them up. (GM characters in such positions don't need to take this skill; it's just a game balance thing for players in these jobs.) A police officer has an Authority score of about 15%, while a federal agent would have a score more like 30%. You can use this skill to wow the yokels, call for backup, obtain the skills of specialists--it's a very broad-based skill. (If you need to coerce someone into obeying you in a normal situation, like writing a speeding ticket, it happens automatically unless the person is predisposed against compliance.) Just make sure you and your GM agree on what kind of authority you are. You can also lose this skill by failing to uphold the responsibilities and expected duties of your station (\"You were out of line, McBlain! Hand in your badge!\"), so be warned.",
        },
        {
            title: 'Doublethink',
            description:
                "This is a weird skill--the skill of briefly convincing yourself of things you really know aren't true. \"I don't know what you're talking about! I didn't shoot nobody!\" It's a short-term and intense form of method acting that involves suppressing your memories under waves of powerful emotion--usually an intense wish that what you're saying was true. When you make a successful Doublethink roll, the next time someone asks you about something, you can give them a brief answer that appears true; you don't have to make a Lie roll because you believe it. The down side of Doublethink is that using it about minor stuff is a rank-2 Self mental-stress challenge, and using it on anything important (\"Of course I love you!\") is a rank-5 Self challenge. (To read about stress checks for madness, see p. 64.)",
        },
        {
            title: 'Hypnotherapist',
            description:
                "This isn't any kind of mind-control shtick. It just means you can put a willing subject into a trance state. You can use this to recover lost memories, reinforce suggestions, and get them to quack like a duck or gibber like a mandrill. You're more than just a sideshow entertainer, however; you're also trained in helping people deal with repressed, distorted, or just plain painful memories. (Meaning, you're qualified to put people under and erase those nasty \"Failed\" dots on their Madness Meters--see p. 69 for info on mental help). Note that it is possible to hypnotize an unsuspecting suspect, but it's hard--you have to roll at least a 40% and still get under your skill. It is impossible to hypnotize an unwilling suspect who knows what you're doing.",
        },
        {
            title: 'Photographic Memory',
            description:
                'This is the ability to rapidly memorize everything in your visual field. You have to do it deliberately and it takes one action. Write down what you\'ve mentally "photographed" when you do it; later you can roll to pull discrete details out of your "picture." (This means you can do that trick where you glance at a page in a phone book and can later recite it back.) A variation is eidetic memory or "total recall" where you can roll to recall anything you paid attention to; this does not allow you to do the phone book trick (you\'d have to thoroughly read the page first instead of just looking at it), but you can (with an okay roll) remember any page of any book you\'ve ever read.',
        },
    ],
    diy: 'Here are some examples of Mind skills you might make up for yourself in consultation with the GM: Automotive Repair, Biology, Locksmithing, Medicine, Strategy, Physics, Psychotherapy, Occult.',
    paradigm: {
        header: 'PARADIGM MIND SKILLS',
        paragraphs: [
            "A Paradigm skill is a deeply held philosophy. It's how you relate to the world. This might be military training, religious faith, or deep skepticism about the unnatural. Taking a paradigm skill helps you with some mental stresses, but leaves you more vulnerable to others. You can only have one paradigm skill, and it must be consistent with your obsession, passions, and personality. (Adepts cannot have a paradigm skill at all, because their philosophy is rooted in their school of magick.)",
            "If you decide to take a paradigm skill--you don't have to--then you link it to two types of mental stresses. One is a stress that your paradigm skill protects you against. The other is a stress to which your paradigm skill is vulnerable. Mental stresses are defined in the Madness chapter beginning on p. 64. If it's appropriate, you can use the same stress for both slots.",
            "Once you create the skill, you must take a failed notch on the vulnerable stress you chose. This failed notch is permanent--it cannot be erased. It is the weak link in your mental armor. Having it does not affect your madness rolls, but it means you are always that one notch closer to suffering a permanent mental affliction. Mark this notch with a pen so you don't lose track of it.",
            'Any time you fail a Mind roll on the protected stress, you may choose to immediately roll again. This time you roll against your paradigm skill, not your Mind stat. If you succeed, you avoid the stress reaction because your philosophical paradigm was strong enough to see you through the stress. You do not, however, get a hardened notch for this success.',
            "There are no re-rolls on your vulnerable stress unless it's the same as your protected one. The permanent failed notch is trouble enough.",
            'Here are some sample paradigm skills you can use, each of which lists its protected and vulnerable stresses in that order:',
        ],
        examples: [
            {
                title: 'Military (Violence/Isolation)',
                description:
                    "Your service in the armed forces indoctrinated you against the horrors of combat, but you're ill-equipped to handle problems when cut off from the chain of command.",
            },
            {
                title: 'Scientific (Unnatural/Unnatural)',
                description:
                    'Your scientific mindset stresses logic, reason, and predictability. While you value an open mind, the contradiction of commonly accepted natural law is very hard for you to assimilate.',
            },
            {
                title: 'Superstitious (Unnatural/Helplessness)',
                description:
                    'You see patterns and symbolic connections where others see only coincidence. This makes you more open to the idea of invisible and sub rosa forces, but your faith in the power of symbolic gestures makes it hard to accept powerlessness.',
            },
            {
                title: 'Corporate (Self/Violence)',
                description:
                    'Your hard-bitten, hard-headed business sense values pragmatism and results above all else. Occasional moral weakness is easy to assimilate as "flexibility." But your world of abstract results and maneuvers does little to prepare you for visceral realities.',
            },
            {
                title: 'Christian (Helplessness/Self)',
                description:
                    'Your faith in the benevolence of a higher power makes it easier to accept setbacks with equanimity. But in accepting the strength of Jesus, you are quick to see the weakness in yourself.',
            },
            {
                title: 'Orthodox Buddhist (Isolation/Self)',
                description:
                    'Your Buddhist doctrines of detachment and non-involvement, coupled with your instruction in meditation, makes loneliness less of a burden--almost a treat. However, pacifism can leave you ill-prepared for the barbarity of modern life.',
            },
        ],
    },
}

export const SOUL_SKILLS = {
    header: 'THE SOUL SKILLS',
    intro: 'These are skills based on interaction and intuition rather than on mental acuity. Any social skill is a Soul skill, as are most artistic skills.\nIf you\'re an adept, your school of magick is a Soul skill. But don\'t just write down "Magick" by itself--include the school title, like Magick: Entropomancy, Magick: Pornomancy, Magick: Cliomancy, and Magick: Dipsomancy. If you\'re not sure yet, go ahead and write down "Magick" on the character sheet. Just make sure and change it to the name of your school of magick once you know what it is.\nAnother rule for adepts: Your school of Magick is your obsession skill. As with martial artists who take Struggle as their obsession skill, you get Cherries. These are special effects triggered whenever you roll a successful match (such as 11, 33, or 66) on your Magick roll. Sample cherries for Magick appear on p. 116, and you can make up your own with the GM\'s approval.',
    charm: {
        header: 'FREE SOUL SKILL: CHARM',
        text: "Charm 15%. You have to make a good impression sometimes--maybe with Miss Congeniality down at the pub, maybe in a job interview, maybe with the high priestess of the cult you're trying to infiltrate.",
        levels: [
            {
                range: '10s',
                description:
                    'Even your friends find you a bit annoying at times.',
            },
            {
                range: '20s',
                description:
                    'You can get along with people, if you have a lot in common. You can flatter the boss without being too slimy.',
            },
            {
                range: '30s',
                description:
                    "You can be entertaining and friendly, even with people you don't particularly care for.",
            },
            {
                range: '40s',
                description:
                    'Whenever an important client comes into town, your boss asks you to take him or her out to dinner.',
            },
            {
                range: '50s',
                description:
                    'You could make a pretty good living as a confidence trickster, provided that you can lie as well as you schmooze.',
            },
            {
                range: '60s',
                description:
                    'You have the skills of a great diplomat or a great seducer (or both).',
            },
            {
                range: '70s',
                description: 'Your honeyed tongue is nigh irresistible.',
            },
            {
                range: '80s',
                description: 'Even your enemies feel bad about hating you.',
            },
        ],
    },
    lying: {
        header: 'FREE SOUL SKILL: LYING',
        text: "Lying 15%. Sometimes you gotta lay it on thick for the sake of the greater good--or just to get out of a traffic ticket. Most people can't do it without looking around nervously, blushing, over-elaborating their stories, etc.",
        levels: [
            {
                range: '10s',
                description:
                    "You can lie convincingly--as long as it's a white lie and you're telling your listener what they want to hear.",
            },
            {
                range: '20s',
                description:
                    "You can put one over on people now and again, as long as you don't have to sustain it for too long.",
            },
            {
                range: '30s',
                description:
                    'You can tell a complete whopper with a straight face.',
            },
            {
                range: '40s',
                description:
                    'You lie with ease and facility. This is a standard level of Lie skill for people who deceive routinely--crooked salespeople, con artists, private investigators, and compulsive philanderers.',
            },
            {
                range: '50s',
                description:
                    "You lie like it's second nature. This is the minimum level of skill possessed by most undercover cops or deep-cover secret agents.",
            },
            {
                range: '60s',
                description:
                    'You can instantly create elaborate and intricate lies, and keep track of them.',
            },
            {
                range: '70s',
                description:
                    'You can present the most illogical untruth and still be persuasive. You can keep track of multiple identities and stories without getting them confused.',
            },
            {
                range: '80s',
                description: 'People basically believe anything you tell them.',
            },
        ],
    },
    examples: [
        {
            title: 'A Friend in the Family',
            description:
                'You have a buddy who\'s a mobster. (Or a forensic pathologist, or an expert in the occult, or whatever.) Your buddy helps you out on minor matters without a roll. ("Hey Rocco, can you spot me a twenty until payday?") Activities involving risk or considerable effort will not only require a roll but an explanation. ("Hey Rocco, can you help me bury the body of this dead senator I got in my trunk?") You lose points off this skill if you only see your pal at your convenience; after all, who likes a friend who\'s only around when he needs something?',
        },
        {
            title: 'Aura Sight',
            description:
                "Even though you're not trained in a school of magick, you're aware of auras. If you make a conscious effort, you can roll to pick up information about someone's magickal aptitude, health, physical capabilities, mood, and general state of metaphysical health. Demon possession and astral parasite infestation are easily detectable. Only living things have auras, however, so you can't tell if an item is magickal or if a car was last driven by a werewolf.",
        },
        {
            title: 'Commanding Presence',
            description:
                "You come across as someone who should be obeyed, regardless of whether you actually have any authority or not. You're the kind of guy who can direct people to the lifeboats in a calm and orderly fashion, tell people convincingly that the situation is under control, and get them to answer questions on the flimsiest of pretexts.",
        },
        {
            title: 'Good Old Whatsisname',
            description:
                'You seem awfully familiar to people. Maybe you just have an unusually average face. Maybe you subconsciously imitate the word choice and accent of those you hear around you. In any event, people are always mistaking you for distant cousins, old high school acquaintances, long-ago frat buddies, etc.',
        },
        {
            title: 'Hunches',
            description:
                "If you make a successful roll, you get a hunch, as explained on p. 7. You can try this skill a number of times a day equal to the tens digit of your Hunches skill. You can't do this in combat--though an existing hunch is valid when combat starts.",
        },
        {
            title: 'Play Dumb',
            description:
                "You're real good at convincing people that you're about as sharp as a sack of wet mice. This means they're likely to underestimate you as a threat and often put the best interpretation on your actions (\"Aw, the poor retard just wandered into a restricted area. Show him out and kick his ass a little, but don't bother writing it up.\") It can also be used to get people to tell you more than they meant to in the process of explaining what they do want you to know.",
        },
        {
            title: 'Vocal Imitation',
            description:
                'You have a knack for recreating sounds with your voice. Not only is this a useful skill for doing duck calls and spicing up your Bill Clinton jokes at parties, it can be remarkably useful for fooling people over the telephone.',
        },
        {
            title: 'Sing the Blues',
            description:
                'You may not be musically trained (or maybe you were) but you can sing a decent blues riff or karaoke along to "Boom Boom (Out Go the Lights)" without sounding like a jackass.',
        },
    ],
    diy: 'Here are some examples of Soul skills you might make up for yourself in consultation with the GM: Persuasion, Acting, Getting Sympathy, Painting, Intimidation, Seduction, Cadging Drinks, Getting Bank Loans, Dancing, Social Worker.',
}

export const UNSKILLED_ACTIONS = {
    header: 'UNSKILLED ACTIONS',
    paragraphs: [
        "Sometimes you need to do things that you don't know how to do--you don't have the right skill, or even the right skill penumbra. You may be in luck, if the dice are on your side.",
        "For minor and significant skill checks, you can roll against the appropriate stat. But your stat has a -30 shift. If you make it, you succeed but only barely--no finesse, no user-definable results, just a lucky but marginal success. Pat yourself on the back and next time, find somebody who knows what she's doing.",
        "For major checks, you can roll a Hail Mary against the appropriate stat. Only matched successes and crits succeed. You don't get to treat the results as a match or a crit, either--they just give you a half-assed, marginal success.",
        'Any unskilled failure is unusually bad. The GM comes up with an appropriate screw job as you bumble your way to disaster.',
        "Example: You don't have a Photography skill, but this doesn't mean you can't point and shoot. If you're taking casual photos at your brother's wedding, you have to roll your Mind stat with a -30 shift. If you succeed, you've got something your mom can stick in her photo album.",
        "Now suppose you're staking out an apartment with your detective buddy. He takes off for coffee, leaving behind his complicated surveillance camera with telephoto lens, etc. Suddenly a car drives up and honks. The surveillance target leaves the building and hurries to the car. You've got to photograph the car, but you have to moments to figure it out. You make the roll against your Mind stat of 58. If you get a 01, 11, 22, 33, 44, or 55, you get an acceptable photograph. If you fail, you might damage the camera. You might even drop it out the window, causing the target and his driver to come beat on you.",
        "But some things are just plain impossible. Even if you have all day to sit in the cockpit of an F-15, humming to yourself and pushing buttons in relaxed comfort, you're just not going to get it off the ground.",
        'The GM is the final arbiter of all unskilled action attempts. She may choose to impose stiffer penalties than suggested if it seems appropriate, and may even disallow the attempt outright. In some cases, she may choose to make things easier.',
    ],
}

export const HOW_DO_YOU_CHANGE = {
    header: 'HOW DO YOU CHANGE?',
    paragraphs: [
        "Only the dead are static. You are a dynamic, living person who isn't content to sit around doing nothing. You're going to get out into the occult underground and make waves. As you do, you're going to make a rep for yourself. But you're also going to get better at the things you do.",
    ],
    instantImprovement: {
        header: 'INSTANT IMPROVEMENT',
        paragraphs: [
            'If you roll a matched success or failure on a major skill check, the skill you rolled against goes up 1% immediately. A given skill can only be improved this way once per session, but multiple skills can each improve once. Stats do not improve this way, only skills, and this does not apply to minor or significant skill checks.',
        ],
    },
    gainingXP: {
        header: 'GAINING EXPERIENCE POINTS',
        paragraphs: [
            'When you take action, the GM can grant you experience points (XP). These are points you can spend to improve your stats and skills at the end of the session, or you can hang on to them to spend them later.',
            'Just for playing a session, you get 1 XP. Thanks for showing up.',
            "If you're present at the climax of a plotline, your GM gives you 1-2 XP. Even if you didn't save the day, even if you got your butt kicked, you still get at least 1 XP for having been there in the clinch.",
            "Each time you do something clever, your GM gives you 1 XP. Figured out a clue? Planned a good ambush? Made things exciting, entertaining, and unpredictable? That's good thinking and merits you a reward...",
            'Finally, at the end of the session everybody but the GM votes on who did the best job. (Each person decides what "best job" means.) You can\'t vote for yourself. The GM breaks ties. Whoever wins the vote gets 1-2 XP, GM\'s call.',
            "You can look forward to 1-8 XP per session. Don't whine if your GM seems stingy with the points--granting XP is one way a GM can pace the campaign. If the GM wants to play in a high-power style, you may get a lot of experience points so you can turn into hardcore bad-asses really fast. If she wants a gritty-realism tone, she'll probably keep the point load low and make you work for 'em.",
        ],
    },
    spendingXP: {
        header: 'SPENDING EXPERIENCE POINTS',
        paragraphs: [
            "Raising a skill by 1 costs 1 XP. Raising a stat by 1 costs 2 XP. However, you can't spend more than 3 XP on a single skill or more than 2 XP on a single stat in a single session. You can improve multiple skills and stats, however.",
            'The only exception to this is new skills. Buying a new skill costs ten experience points. It starts out at 10%. Your GM may decide that you need a teacher or special training to gain a new skill. If you want to fly a helicopter, for example, you need to take lessons.',
        ],
    },
}

export const SOMETHING_TO_THINK_ABOUT = {
    header: 'SOMETHING TO THINK ABOUT',
    characterCreation: {
        header: 'CHARACTER CREATION',
        paragraphs: [
            "First and foremost, Unknown Armies is about making a good story. You're not playing it against the GM and you're not playing it against the other players. You're playing it against the fictions your GM is creating to oppose you.",
            "Now this may sound real artsy-fartsy and abstract, but in the end it's simple: the best story is the one that keeps getting told. So all the point-stacking in the world isn't going to save a boring character.",
            'What makes a character boring? Safety is the biggest thing. This game (like most roleplaying games) is all about risk, danger, adventure, and intrigue. Since you signed on to play, you have to accept the fact that bad things are likely to happen to your character, including madness, maiming, and death.',
            'If you try to build a character who is immune to all those things, not only will you fail, but your character will be built around avoiding conflict (or at best, surviving it) instead of resolving it. Sure, you want your character to be competent, and the rules are tools to do that. But he should be just as competent at starting things as at finishing them.',
            "If you want your character to survive in UA, it's easy: ratchet up your accounting skill and play a guy who works for a bank. Of course, you won't be doing anything while everyone else is doing everything--but you'll survive! (Bleah.)",
            "If you want to do more than survive, you'll need an interesting character. Lucky for you, the rules are designed to help you develop one.",
        ],
    },
    obsessedSkills: {
        header: 'OBSESSED SKILLS',
        paragraphs: [
            'Your obsession skill is a really big deal. Besides defining the focus of your character, it jacks up your chances of success in a major way because you can always flip-flop the roll. The statistics show that when you account for flip-flop, your effective skill is substantially higher than your actual skill:',
        ],
        table: [
            { actual: 10, effective: 18 },
            { actual: 20, effective: 34 },
            { actual: 30, effective: 50 },
            { actual: 40, effective: 63 },
            { actual: 50, effective: 74 },
            { actual: 60, effective: 83 },
            { actual: 70, effective: 90 },
            { actual: 80, effective: 95 },
            { actual: 90, effective: 98 },
        ],
        paragraphs2: [
            'Of course, adepts get this all the time because Magick is their obsession skill. But if you have a 50% obsession skill in firearms, martial arts, or whatever, it works like a 74% skill in play.',
        ],
    },
    whyNoSkillList: {
        header: 'WHY NO SKILL LIST?',
        paragraphs: [
            "Some roleplayers, and even some entire groups, are just not going to be happy without a hard-coded list of skills for the game and a definitive list of which stat governs which skill. And, frankly, they're not out of line. Most games do something like that, and our approach can potentially lead to disagreements and confusion. (There's a list of sample skills in this chapter, but we freely admit it's not exhaustive.) Here's why we've done it this way.",
            "First off, it's simple. Having a big list of skills to choose from--and a much larger pool of points to spread among them--really ratchets up the time it takes to make a character and the complexity involved in doing so. When you have a big pool of points to spend and a lot of choices to make, you're going to sweat over every decision and worry about juggling the numbers in umpteen different ways. We think that just having a handful of important skills--and resolving actions without a related skill by common sense, GM fiat, or a roll against an appropriate stat--is a smarter and easier way to play.",
            "Second, it's pure. In games where characters all have big lists of skills, the differences between characters aren't immediately apparent. Keeping the number of skills down makes it obvious what the character's specialties are. It helps to define the character without a lot of rigmarole.",
            'Third, it lets you use your imagination. Instead of going through a shopping list of standard skills, you are asked to think, "What does my character do that is noteworthy?" and then see what pops into your head. Maybe white-water rafting is something that would be a big part of your character\'s life, but a skill like that isn\'t going to turn up on many roleplaying game skill lists. You can also modulate a skill to better reflect your character. Where a typical roleplaying game skill might be History, you can take 17th Century French History. Make your skills reflect who your character is, rather than having your character defined by what skills are available.',
            "Finally, it encourages cooperation. Yes, there is a red flag over this approach to skills--you're reading it, in fact. But that flag doesn't mean you're supposed to challenge the GM over the governing stat of every skill or what a skill can do. What you're supposed to do is to work with the GM in an open atmosphere of cooperation. If the two of you disagree over the nature of a skill, find some middle ground. But just accept that the GM's word is final. If your disagreement occurs during a game session, feel free to discuss it in depth after the game. But don't hold up play with an argument. Accept the GM's ruling and move on.",
            "We really think this is a good, clean system, and one that is very appropriate for the game. Other games have used it to great success. If you disagree, you're welcome to come up with something on your own. Gamers do it all the time--it isn't hard. Just grab the rulebook for a roleplaying game that you think has a good skill set, scribble in the margin which UA character stat governs each skill, and use that as your skill guide. If you think characters should buy more skills than just a handful, multiply the number of points available. As a rule of thumb, assume that the typical UA character has ten to fifteen skills (including the free ones). For every multiple of ten skills that your characters are required to spend points on, double the number of points available.",
        ],
    },
    whyTheWeakSkills: {
        header: 'WHY THE WEAK SKILLS?',
        paragraphs: [
            'A common question people had about first edition UA basically boiled down to, "Why are skills so low?" There are a couple reasons for this: the mechanics and the setting.',
            "A skill in UA is not like skills in other games, in that it measures your ability under duress. Most games, particularly horror games, are about perilous, terrifying situations. Yet it's not uncommon for a skill to measure your chance to do something under laboratory conditions. Some games don't even bother to modify this: your chance to fix the Jeep on a lazy Sunday with your tools, your buddies, and a case of beer is the same as your chance to fix the Jeep when it's your only escape and the monsters are going to show up in twenty minutes. Others give you the \"lazy Sunday\" score and make you add and subtract all kinds of modifiers on the fly.",
            'Rather than slow the pace of play with all that math, it seemed smart to have "nail-biting tension" as the benchmark skill level. So if a skill seems low, ask yourself "what would my chances be if it was life or death?"',
            "The setting reason is a little more involved. UA is a horror game. It's about uncertainty and tough choices. Really high levels of competence reduce the horror. If you can rely on your 75% Firearms skill to see you through, enemies aren't terrifying: They're just paper tigers.",
            "If the skills seem low, don't put trust in your skills. Push things in your favor. Don't like your Initiative? Plan ambushes! Struggle seem too low? Outnumber your opponents! Can't get help with just a low Charm roll? Think of compelling reasons the guy should help you even if he hates your guts!",
            "The two halves of a PC are player and character. In a lot of games, if your character's stats are buff enough, you can be a lazy player. And sure, that's less work, but it's less rewarding too. We want you to get your money's worth out of UA, and if that means more planning, more scheming and more sacrifice--well, so be it. It's tough love, baby.",
        ],
    },
}
