export interface GoalItem {
    name: string
    description: string
}

export interface PlayingTheGameContent {
    chapter: string
    title: string
    introParagraphs: string[]
    gettingBusyTitle: string
    gettingBusyParagraphs: string[]
    yourGoalTitle: string
    yourGoalParagraphs: string[]
    goals: GoalItem[]
    yourGoalSummaryParagraph: string
    yourObsessionTitle: string
    yourObsessionParagraphs: string[]
    yourPassionsTitle: string
    yourPassionsParagraphs: string[]
    openingYourMindTitle: string
    openingYourMindParagraphs: string[]
    goingMadIntroParagraphs: string[]
    closingYourMindTitle: string
    closingYourMindParagraphs: string[]
    meetingAndGreetingTitle: string
    meetingAndGreetingParagraphs: string[]
    goFigureTitle: string
    goFigureParagraphs: string[]
    socialEngineeringTitle: string
    socialEngineeringParagraphs: string[]
    structureHackingTitle: string
    structureHackingParagraphs: string[]
    dataAnalysisTitle: string
    dataAnalysisParagraphs: string[]
    makingAlliesTitle: string
    makingAlliesParagraphs: string[]
    losingAlliesTitle: string
    losingAlliesParagraphs: string[]
}

export const PLAYING_THE_GAME: PlayingTheGameContent = {
    chapter: 'CHAPTER SIX',
    title: 'PLAYING THE GAME',
    introParagraphs: [
        "You know a few things now. You know who you are, what you can do, and how you can change. You know how to handle yourself in a fight, even if that means slapping a number on your back and making like the marathon. You've even popped your hood and gotten your hands dirty mucking around inside your brains. Now it's time to learn what to do with all this. It's time to play the game.",
    ],
    gettingBusyTitle: 'GETTING BUSY',
    gettingBusyParagraphs: [
        "There are no instructions on how to find the occult underground. You don't get it handed to you on a platter, complete with a copy of Secret Magick Cults For Dummies. You have to find it for yourself. The best way to do this isn't spending time in a library or asking your guidance counselor for help. The best way is simple: pick a goal, follow your obsession, trust your passions, and get ready for trouble.",
        "The secret to finding the occult underground is to create it for yourself. You and your group start doing things, learning things, and the fact that you're making things happen attracts attention. Just deciding you're going to be part of the occult underground is like putting out an \"Open For Business\" sign. You start giving off vibes that tell the right people you're one of them. Next thing you know, there's a knock at the door or a tap on the shoulder and somebody's got a proposition for you.",
        "Get prepped. Start acting like you're a part of the occult underground and it'll become a part of you.",
    ],
    yourGoalTitle: 'YOUR GOAL',
    yourGoalParagraphs: [
        "What do you want? Your group wants something, sure. But what do you want? It could be something selfish, altruistic, or indifferent. It might coincide with your group's goal, or your group may just be a vehicle for getting what you want. Power? Wealth? Pleasure?",
        "There's something else to consider: what would you risk to get what you want? You might be willing to die for it, or lose a friend, or just lose your job. The more vital your goal, the more it's going to violate the comfort zone of everyday life--and the closer you'll be to finding the occult underground.",
        "Figure out your goal and make a note of it, plus how you're going to achieve it. That tells you some useful things right there. If your goal is to pull a bank heist and retire, the first thing you need to do is hook up with some people who can take down the score.",
        'Here are some sample goals and how you could pursue them:',
    ],
    goals: [
        {
            name: 'Payback',
            description:
                "Someone whacked your kid brother, and you're out for revenge. You can start by finding the scum that pulled the trigger, but you won't be satisfied until you've gone as far up the food chain as you can. Somewhere, there's a whole system in place that considered your brother's death a necessity. You're going to take down that system one corpse at a time. You need people with street contacts, people with brawn and brains, people who have good reason to help you out. The enemy of your enemy is your friend.",
        },
        {
            name: 'Understanding',
            description:
                "You've had an experience you can't explain--your trigger event. You can't ignore it any more. Go back to where it happened. Relive the experience. Start at ground zero. Find the people who know about this kind of bad craziness. Find someone who has had the same experience. Learn what they know. Make sense of your life.",
        },
        {
            name: 'Independence',
            description:
                "You're not living your own life. You need to get out of your parent's house, out of your boring job, out of your loser scene. You have a passion for life and an obsession with something that won't let you sleep. Stick a match in your world and sculpt a new one from the ashes. Quit your job, say goodbye, pack a bag, and hit the streets. Look in the eyes of the people you meet as you walk this strange new road: some of them have the look you see in the mirror, the haunted look of a seeker. Those are your people.",
        },
        {
            name: 'Greed',
            description:
                "You want the fly car, the cool clothes, and the mansion guarded by pit bulls in diamond collars. You want the good-looking people lounging 'round your pool, drinking your champagne, and trying to kiss your ass. Forget enlightenment, forget being a better person, forget personal fulfillment and all that Oprah crap. You want stuff. More stuff is better, and while people squawk about all that altruistic, social justice, hard workin' American dream bullshit, you've noticed they all seem pretty eager for stuff too. There's only so much to go around, so you need an edge: something to get you on the fast track. Unless you'd rather hump the chump change at Arby's and work your way up the corporate ladder. Uh huh. Right.",
        },
        {
            name: 'Ambition',
            description:
                "In the final analysis, power is simply the ability to get things done. It is the line that divides those who get what they want from those who take what they're given. In the final analysis, it doesn't matter what you want until you have the power to make it happen. A powerless fiend is just as pathetic and insignificant as a powerless saint. It therefore stands to reason that the acquisition of power is an essential step, no matter what concrete goal you decide upon.",
        },
        {
            name: 'Altruism',
            description:
                "People are hurting and you want to help. The world isn't just or kind, but we can be if we let ourselves. And if you don't, if you choose to be cruel or selfish or to simply look away, then what's the point of being human?",
        },
    ],
    yourGoalSummaryParagraph:
        "One more thing about your goal: people who get everything they want are dead people. It isn't the destination so much as the journey. It's the friction between what you want to pursue and what you are able to achieve that makes your life interesting. Don't skip to the end of the book just to read the last page. Throw yourself into every single day, make every stage of your goal a lifetime in itself. Think of those Russian dolls, one inside the other. The biggest one is your goal, the thing you're after. It's bright and gaudy and hard to miss. But inside of it are all the experiences you're going to have along the way, and those are treasures and those are surprises and those are the things you want to savor the most.",
    yourObsessionTitle: 'YOUR OBSESSION',
    yourObsessionParagraphs: [
        'Your obsession is critical. When your brain is idle, your obsession is what you turn to. Even when you think of something else, you tie it back to your obsession.',
        "It could be linked to your goal, or to that of your group. But it's not as concrete as a goal. If your goal is to make a million dollars, you could achieve it. If your obsession is wealth, you could never have enough.",
        'Your goal is what you plan and do. Your obsession is how you understand the world.',
        "Maybe your obsession is \"toughness.\" This infuses your goal of becoming stronger and more dangerous, but it also colors the way you see every situation. If you witness two people compromising on something, you know neither of them was tough enough to make the other cave. If you see a guy you hate drive off with three slugs in his gut, you're furious--but you respect him for being so hard. Even buying a car feeds off your obsession. You want a truck that can take a lot of punishment, but it's also got to look tough. It's who you are, and how you want to be seen, because it's the thing that matters most to you.",
        "Somebody obsessed with wealth would see these same things differently. When those two people compromise, he is impressed they're acting like reasonable businessmen and not tough-guy whackjobs. He's angry when the enemy gets away, because the time he's spent taking the guy down is an investment that went bust--and now he has to calculate how much pursuing an angry, wounded foe is really worth. As for a tough truck, forget it. He might pick a cheap car to save his capital for more important things, making it a symbol of his frugality and wisdom. Or he might go for a flashy BMW, a status symbol to display his wealth and an emblem of quality.",
        'Your obsession is the lens you see the world through, the principle you organize your life around, and the key that unlocks all the input you get from your five senses.',
    ],
    yourPassionsTitle: 'YOUR PASSIONS',
    yourPassionsParagraphs: [
        'Your passions mean a lot to you. They are stronger than reason and intellect. They are stronger than willpower and drugs. They come bubbling up from deep inside you no matter what you do.',
        'When your passions erupt, you lose some control. Those are the times when you are at your most human, the most true to yourself. Your social filters drop away and you are pure existence. They may conflict with your goal, or even your obsession. They may arise at the worst time, and put you in terrible danger. But to deny them is to deny yourself.',
        "Strong people find ways to channel their passions. Maybe you're in a tense negotiation, with everything riding on the line. Something triggers your rage passion and you lose your temper. Use that anger. Instead of just lashing out at the source, reframe why you're angry in the context of the negotiation. Turn your fury to your advantage. If you can.",
        "The GM may set up situations where your passions threaten to defeat you. Don't suppress them. Embrace them, channel them, use them, be them.",
    ],
    openingYourMindTitle: 'OPENING YOUR MIND',
    openingYourMindParagraphs: [
        "Going mad is the worst thing that can happen to you short of death. It is a terrible, shattering experience, not a cliche-ridden Oscar-grabbing thrill ride of hammy acting. Don't approach it as an opportunity to get wacky. Respect it for what it is: the ultimate betrayal of your own mind.",
    ],
    goingMadIntroParagraphs: [
        'Going mad leaves you naked. It robs you of choices. It means your mind has been stressed so hard for so long that in the moment of panic, only primal animal reactions remain. Fight with tooth and nail. Flee headlong, abandoning everything and everybody. Or freeze, shut down, turtle up in hopes the threat somehow overlooks you.',
        'Once the moment passes, the more insidious side of insanity can emerge. A mental illness does not change or replace your essential character. Instead, it often brings that character to the fore in distorted and disproportionate ways. If you were always cautious, you become recklessly violent--but only if the caution was just a mask for a powerfully repressed impetuousness. If you genuinely were cautious, permanent madness is more likely to come to you as an irrational caution, a disproportionate caution, a caution that makes no logical sense--but which has a meaning to you that transcends logic.',
        'Insanity is the failure of your rational side. It is the death of options. It is when you cannot choose between reasonable paths because you can no longer judge them.',
        "Madness is what you see when you've got nothing left to fall back on.",
    ],
    closingYourMindTitle: 'CLOSING YOUR MIND',
    closingYourMindParagraphs: [
        "Getting callous towards threats is a dead-end street. Where's the challenge in being a null? What's the excitement in deadening your head? It also cuts off options. Your emotional inputs are clogged. True, you don't get scared when something nasty happens. But you also couldn't care less when something good happens. You're so emotionally insulated you can't feel a damn thing.",
        'You only have so much "fuel" for your feelings. When you get callous, your emotional gas tank is empty. You\'re running on fumes. Nothing is worth doing because you know there is no payoff. No pleasure, no sensation of success, no satisfaction in camaraderie. It all loses meaning.',
        "It may be that you dig this for a while. If you approach it as an opportunity to give you and your group interesting problems, maybe there's some value there. But you can't maintain it for long. The bonds that hold you to the group don't last when you're a walking corpse. Make some trouble, explore this terrain, and then fight your way back to life.",
        "When you're ready to fight back through therapy, don't just roll dice. Talk it out. What drove you to this strange place? The rest of your group can help. They might take the roles of other people in therapy with you for a bit, asking questions and probing to the heart of where you went wrong. Then roll the dice.",
    ],
    meetingAndGreetingTitle: 'MEETING AND GREETING',
    meetingAndGreetingParagraphs: [
        "The occult underground is a conceptual space, not a physical one. But as much as it's a churning fire of ideas, it's also a social network of people. Concepts don't live outside the brain, and conceptual spaces only exist where people are interacting.",
        'You deal with people based on your personal and group goals, your obsession, your passions, and your mental state. There are times when you really have to strut and challenge.',
        'There are other times when you just shut it down and follow the pack. You need to know when one approach is better than the other.',
        "Within your group, you can sometimes justify popping off and letting one of your allies have it. If she's been getting in your face, or disrespecting you, you need to stand up for yourself. But you're a group, not a bunch of punks on the playground. Know when to stand your ground and when to back down. No group goes without arguments, and if you weren't such a passionate person you probably wouldn't be hanging with these people anyway. It's your common drive that brought you together. A big blowup can even strengthen your group, revealing your true selves to each other and finding a way to communicate in the aftermath of fury. The time to do this is not when the chips are down, though. Pick your fight. When you're in the downtime, talking and planning and hashing things out, that's when the time is right to open up and say your piece.",
        "It's different with people who aren't in your group. To the world at large, you can choose the face you show. It's expected. Behave the way you want to be perceived. If that means copping an attitude, or shrugging off the small stuff, don't hesitate. There are still right times and wrong times to tell the world who the hell you are, but treat it as a conscious decision. Don't just fly off the handle.",
        "There's more to dealing with people than conflict. Like the greeting cards say, smell the flowers sometimes. If somebody does well, don't just let it go by. React. Interact. Mix it up. Establish yourself and your relationships with the people you meet. Don't just sit there, watching the world go by, wondering if you'll ever get to roll the dice. You are the dice. Roll your own bones.",
    ],
    goFigureTitle: 'GO FIGURE',
    goFigureParagraphs: [
        "The occult underground doesn't advertise. If you're going to find it and get into it, you're going to have to ask questions. The more you look, the more mysteries you find. Here's the straight dope on finding stuff out.",
    ],
    socialEngineeringTitle: 'SOCIAL ENGINEERING',
    socialEngineeringParagraphs: [
        "That's what con artists and old-school phone hackers called it when they contacted somebody in authority and talked them into revealing what they shouldn't reveal. The blunt-force approach is lying and intimidation. Tell them you're a cop, or a CIA agent, or a troubleshooter from the home office looking for downsizing opportunities. Or you can be clever. Don't come right out and say you're one thing or another. Just be chatty and confident. \"Yeah, hey, I'm supposed to check on that thing that happened last night. Were the passcodes busted or what?\"",
        "Sometimes the mystery you have to solve didn't leave any witnesses. Check property records at city hall, blueprints filed with the planning office, newspaper archives, and the ever-popular internet.",
        "Speaking of the internet, you can drop fifty bucks--or a lot more if you hire a real snoop--and get credit records, shopping profiles, even medical records. Most of that stuff isn't legal to access, but legality is the least of your worries right now.",
    ],
    structureHackingTitle: 'STRUCTURE HACKING',
    structureHackingParagraphs: [
        'The old B&E--breaking & entering--is a time-tested way to get the dope. Hire a pro to lift fingerprints and bribe someone to run them through the big databases. Found a curly hair on the floor? Pay a lab to compare it to samples you\'ve sneakily gathered from likely enemies. Free-enterprise DNA testing is your friend. When billboards advertising "1-800-WHO\'S THE DADDY!" offer their services to unwed mothers, you know the days of privacy are gone. Make the most of it.',
        "Getting in can be a pain. Guard dogs, alarm systems, security guards making eight bucks an hour--what's a guy or gal to do? Get a pro on your side and it all turns to butter, or amateur-hour your way through and end up in the paddy wagon with the vomit brothers. Of course, there are rumors of all kinds of freaks in the occult underground who can walk through walls, spy from the astral plane, talk to the dead, or turn dogs into cats. 90% of everything is bullshit but maybe you can find the right duke to lend a hand. She'll want something in return, but them's the breaks.",
        "But why go in when people come out? Park your ass in a rented car all day and play detective. Watch the right people, then B&E their homes--security is low, and chances are good they have papers in their home desk, documents on their laptop, or passcodes that can get you inside the target. Good security requires rigor and discipline, and people are lazy. Exploit their weakness and get what you need to move on. Sharks die if they don't keep swimming.",
    ],
    dataAnalysisTitle: 'DATA ANALYSIS',
    dataAnalysisParagraphs: [
        "Once you get a bunch of scrawled-on napkins, accounting records, and dirty pictures, you have to put it all together into something coherent. You have to solve the mystery. Rolling dice is lame. The GM should be able to tell you enough info about all these clues that you can put the pieces together in your own sweet head. And don't just look at the physical stuff. Think about actions, think about motives. If some people made a move on you, what did they have to gain? Always question intent. And always follow the money.",
    ],
    makingAlliesTitle: 'MAKING ALLIES',
    makingAlliesParagraphs: [
        "You can't do this alone. You need allies. Not just the people in your group, but other groups too. There's two ways to make the decision of who to approach: common interest and common sense.",
        "Common-interest allies are like-minded people who fight alongside you because you're all after the same thing.",
        "Chances are good you can trust them, as long as you can share whatever it is you're after.",
        'Common-sense allies are those you hook up with to get what you need. President Lyndon Johnson kicked ass when it came to using common-sense allies. Top law dog J. Edgar Hoover had been a major thorn in the sides of JFK and RFK, but Johnson slapped him hard and kept him in line without making him an outright enemy. He even said this of Hoover: "I\'d rather have him inside the tent pissing out than outside the tent pissing in." The man knew how to use people. You may end up fighting next to whacked-out psychopaths, but they\'re pretty good in a fight so what the hell?',
        "You'll find that a lot of people in the occult underground are stone paranoid freaks. But that doesn't mean they can't cut deals--it just means you have to play to their fears and delusions. People who are so obsessed with the nature of identity that they can reshape their own bodies aren't usually known for their grace and social skills. Back when you were going to keg parties and asking your parents for textbook money, these whackjobs were sitting in dank basements trying to eradicate the id. They may be paranoid, but they probably aren't very sophisticated. Make the most of this.",
    ],
    losingAlliesTitle: 'LOSING ALLIES',
    losingAlliesParagraphs: [
        "Then there's betrayal. You realize your allies are costing you more than they're giving in return, and you know it's time for the kiss-off. But divorces in the occult underground can be messy. There's the weasel play, the equivalent of having an affair just to get caught. Convince them you aren't worth their time anymore and they drop you like yesterday's boyfriend. Just don't pull this at a point where you are worth something to their enemies, or they might Judas your ass on the street for dimes.",
        "You could screw them over. The trick to betraying an ally is the betrayal has got to be complete. The last thing you want is to see your old penpals out for revenge, with a special delivery just for you. No, if you're going to turn on somebody you need to do a holistic hosing. Leave nothing standing and keep your hands as clean as possible. Just remember that bastards have friends, and even a total hosejob probably leaves some weeping kid brother, third cousin, or secret acolyte standing in the rain, screaming your name, and swearing a blood oath to nail you to the wall. Oops.",
        "Stuff to remember: Without allies, you're doomed. You'll make new enemies no matter who you ally with. Your allies are thinking the same things about you that you're thinking about them. Someone who betrayed others for you is likely to betray you for others. And snitches get stitches.",
    ],
}
