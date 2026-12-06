export interface RumorItem {
    id: string
    text: string
}

export interface TimelineItem {
    year: string
    location: string
    description: string
}

export interface WitnessItem {
    name: string
    title: string
    paragraphs: string[]
}

export interface SubSection {
    title: string
    paragraphs: string[]
}

export interface GlobalOverviewContent {
    chapter: string
    title: string
    rumorsLeft: RumorItem[]
    rumorsRight: RumorItem[]
    welcomeTitle: string
    welcomeParagraphs: string[]
    witnesses: WitnessItem[]
    whatYouKnowTitle: string
    whatYouKnowParagraphs: string[]
    afterlifeTitle: string
    afterlifeParagraphs: string[]
    magickTitle: string
    magickParagraphs: string[]
    adeptsTitle: string
    adeptsParagraphs: string[]
    avatarsTitle: string
    avatarsParagraphs: string[]
    otherMagickTitle: string
    otherMagickParagraphs: string[]
    dukesAndCabalsTitle: string
    dukesAndCabalsParagraphs: string[]
    cabalsDetailTitle: string
    cabals: { name: string; description: string }[]
    occultMainstreamTitle: string
    occultMainstreamParagraphs: string[]
    mainstreamSubSections: SubSection[]
    occultUndergroundTitle: string
    occultUndergroundParagraphs: string[]
    undergroundSubSections: SubSection[]
    underUndergroundsTitle: string
    underUndergroundsParagraphs: string[]
    adeptUndergroundTitle: string
    adeptUndergroundParagraphs: string[]
    avatarUndergroundTitle: string
    avatarUndergroundParagraphs: string[]
    competingUndergroundsTitle: string
    competingUndergroundsParagraphs: string[]
    clawsOfTigerTitle: string
    clawsOfTigerParagraphs: string[]
    timeline: TimelineItem[]
    whatYouHearTitle: string
    whatYouHearParagraphs: string[]
}

export const GLOBAL_OVERVIEW: GlobalOverviewContent = {
    chapter: 'CHAPTER SEVEN',
    title: 'GLOBAL OVERVIEW',
    rumorsLeft: [
        {
            id: 'rl1',
            text: 'The secret rulers of the world--Count Dracula, Merlin, and the Wandering Jew--meet every year that ends in a zero in a private club in the West End of London named the Mandragora Arms to discuss "business" for the coming decade.',
        },
        {
            id: 'rl2',
            text: 'There is a cabal operating in fast food restaurants who want to take over the world by drugging the most popular fast food with powerful magical drugs.',
        },
        {
            id: 'rl3',
            text: 'The internet is one big engine. The faster the information flows, the more power it generates. If anyone could find out how to harness this power they could rule the world.',
        },
        {
            id: 'rl4',
            text: "Brendan Behan's pint glass sits behind the bar in a Dublin pub. Any who drink from it have words flow from them, but at what price?",
        },
        {
            id: 'rl5',
            text: "All those cell phone towers aren't really for cell phones. They are built by the government agency known as CTAP, who found a way to harness innate magical energy from unsuspecting people. What they are going to use it for is still unknown.",
        },
        {
            id: 'rl6',
            text: 'The president is actually a clockwork under the control of a cabal of seven teenagers.',
        },
        {
            id: 'rl7',
            text: 'Nearly every nursery rhyme originated as teaching tools for magicians. You don\'t even want to know the magickal meaning of "Three Blind Mice."',
        },
        {
            id: 'rl8',
            text: 'Dolphins evolved from humans millions of years ago.',
        },
        {
            id: 'rl9',
            text: 'Cats are powerful alpha-wave generators and are being used by secret government agencies as a renewable source of energy.',
        },
        {
            id: 'rl10',
            text: "The ice-cream guy at the corner of 9th and Liberty keeps a talking human head at the bottom of his cart, under the dry ice. For a silver dollar, he'll let you ask it one question; it knows the identity of everyone who wants you dead--and why.",
        },
        {
            id: 'rl11',
            text: '"Skull and Bones" is more than just a name. The U.S. government is ruled by the talking skulls of every dead president, animated using ancient Celtic techniques. Kennedy was shot in the head because he was a powerful psychic and would have taken over.',
        },
        {
            id: 'rl12',
            text: "There's a guy in Belgium who handcrafts snowstorms for sale in glass bottles.",
        },
        {
            id: 'rl13',
            text: 'Never whistle "Yankee Doodle Dandy" while standing at the Alamo just before the sun comes up.',
        },
        {
            id: 'rl14',
            text: 'Cars have grown to hate people.',
        },
        {
            id: 'rl15',
            text: "There's a guy up in Canada, blind from birth, who paints very pretty pictures of swans on old engine blocks. He says they're pictures of God.",
        },
        {
            id: 'rl16',
            text: 'Good news: tantric sex magick works!',
        },
        {
            id: 'rl17',
            text: "There's a cult in California who've found a way of crossing voudoun with The Picture of Dorian Grey. They stay the most beautiful of the beautiful people while a village in Kansas gets steadily uglier.",
        },
        {
            id: 'rl18',
            text: "There's a tape floating around containing a record of a ritual to produce a soundtrack to the caster's life. The intention was to never again miss anything suspicious or ignore a romantic moment. At the end there is only a long, eerie noise--and then static.",
        },
        {
            id: 'rl19',
            text: "There's a sandwich shop in Atlanta where, if you order the special of the day, along with a hot beverage, they include a small slip of paper telling you the date of your death. Most people just throw it away or eat it by accident.",
        },
        {
            id: 'rl20',
            text: "One of the most powerful adepts in the world resides in Alert, in the North-West Territories. It's worth the trip.",
        },
        {
            id: 'rl21',
            text: "There's a kid in Little Rock, Arkansas who gains magical power from boredom.",
        },
    ],
    rumorsRight: [
        {
            id: 'rr1',
            text: 'The Comte runs an email list where you can hear about the plans for the universe and swap cookie recipes and so on.',
        },
        {
            id: 'rr2',
            text: 'Cats have their own school of magic, which is a bit like dipsomancy, except with cat toys. How do I know this? My cat told me. Why do you ask?',
        },
        {
            id: 'rr3',
            text: "The new Euro currency can't be used by Plutomancers.",
        },
        {
            id: 'rr4',
            text: "There's a spot in central Delaware where something very famous happened, something central to the history of the United States. Kids read about it in the history books, and tourists go there to visit. But the Cliomancers who live near there, and who harvest the magick from the area, alter the minds of those who visit the area, so that once they've visited the site, they not only forget about the site but are incapable of learning about it ever again.",
        },
        {
            id: 'rr5',
            text: "At great peril to one's life and soul, one can use the Vedic texts to predict mundane events, such as the outcome of football games, and thereby make a great deal of money. The Illuminati have used numerous sacred texts to earn money in this way.",
        },
        {
            id: 'rr6',
            text: "Some--many? all?--pets are telepathic, and keep notes on which humans treated them well and which didn't. One day they will repay us all, for good and bad.",
        },
        {
            id: 'rr7',
            text: 'Clove cigarettes with a diamond emblem on them are used to pass charges from one mage onto another. Nobody knows exactly who makes them.',
        },
        {
            id: 'rr8',
            text: 'The damnation of the Illuminati is the inability to die of natural causes, coupled with the inability to procreate; and with every passing year, the degree of pleasure they obtain from their senses diminishes.',
        },
        {
            id: 'rr9',
            text: 'If you sync the London recording of Jesus Christ Superstar--y\'know, the one with Murray Head as Judas?--with the DVD of Casablanca, just wait til the song "Poor Jerusalem" comes on--everything will become clear when you hear the song explaining the visuals in the movie.',
        },
        {
            id: 'rr10',
            text: "Many high-ranking policemen are initiates in a school of law-based anti-magick. They use the power gained from upholding the law to reinforce morality. They're fighting a war against a group of corrupt cops who use power from oppressing the innocent to further their own goals. Nearly half of police actions are somehow involved in this conflict.",
        },
        {
            id: 'rr11',
            text: 'You like the Little Rascals? Smitty, a buddy of mine in \'Nam, had an aunt who collected Our Gang stuff. She gave him a lock of "Alfalfa" Switzer\'s hair as a good luck charm. Switzer would cut off his trademark cowlick every so often when he was a teen and sell it for dope money. And man, Smitty would do some crazy stuff when we were in the shit, and always came up without a scratch.',
        },
        {
            id: 'rr12',
            text: "The reason why no Iconomancer has been able to channel Jim Morrison, the Lizard King, is due to the fact that Jim Morrison made history as the first Iconomancer. Jim Lives. And he's channeling himself and living in L.A.",
        },
        {
            id: 'rr13',
            text: "All of the world's remaining Templar Knights report directly to seven Japanese women who share an apartment in Tel Aviv.",
        },
        {
            id: 'rr14',
            text: "Those Make Money Fast emails aren't spam! They all carry fragments of the secret number of the Beast in them; if you collect enough of these mails, you can reconstruct the name and talk to the Adversary!",
        },
        {
            id: 'rr15',
            text: 'If you climb over the old brick wall in Evergreen Street at the right time, you can get into the land of the dead.',
        },
        {
            id: 'rr16',
            text: "There is a magick word. It powers all magick. Every time it is spoken, magick's flow gets a tiny push. This word starts with 'th' and ends with 'e'. No word is more common. If you never speak it, magick cannot affect you.",
        },
    ],
    welcomeTitle: 'WELCOME TO THE OCCULT UNDERGROUND.',
    welcomeParagraphs: [
        'Beneath the living mirror of heaven, above the streets with secret names, there is the world of our desires: the occult underground. You are a part of this world.',
        "The occult underground is not made up of ordinary people. It comprises obsessed visionaries, mystic degenerates, hardcases with doctorates, fallen pagans, renegade scholars, drug-dealing hermaphrodites, actors who refuse to be seen or heard, military vets bent for Masons, children raised as gods, sewer dwellers, kill-crazy psychos inspired by Logan's Run, worshippers of cardboard boxes, those who know the language of cats, secret societies of grocery-store clerks, the followers of James Dean, holistic terrorists, stigmatic talk-show hosts, that kid in third grade who ate his thumb, autistic clairvoyants, old souls in new bodies, practitioners of Tantric channel-surfing, JFK-suicide conspiracists, people who believe we never landed on the moon, people who believe they landed on the moon, and people who believe they are the moon.",
        'And these are your people.',
        'And you are one of them.',
        'And every one of you knows a secret no one else understands.',
        "That it's not enough to merely believe in something.",
        'That you have to become that belief.',
        'That the world is you and when you change yourself the world changes too.',
        "The mundanes can't figure you out. It doesn't matter if you punch a clock at an auto shop or collect a six-figure salary at a global conglomerate. It's not important if you're the most reliable person at your job or if you get fired every couple months. You just have this vibe that tells the straight world not to look too closely. Normal people who get into your life get out again pretty damn quick. They don't understand that what you do is not who you are.",
        "In the occult underground, your people love you. If they don't love you, at least they understand you. If they don't understand you, at least they tolerate you. If they don't tolerate you, at least they fear you.",
        'Beats the straight world any day of the week.',
    ],
    witnesses: [
        {
            name: 'WITNESS: AMANDA WILKES',
            title: 'PRIVATE DETECTIVE',
            paragraphs: [
                "Once you've found The Weird, The Weird finds you. I don't think this is any kind of Zen voodoo karma bullshit. I think people just talk.",
                'When I was a cop, I had the bad luck to get assigned The Case of the Hijacked Bloodmobile. After we solved it, my partner Barney and I got painted with the X-Files brush until he requested a transfer to Wire Fraud and started telling everyone that I was the oddball. Thanks, Barney. Thanks a lot.',
                "It got ridiculous. Not right away, but it wasn't really all that gradual. It was more like every cop in Baltimore realized that they could shaft me with the freakshow mumbo-jumbo and that I wouldn't Section-8 or drop the ball. If they'd been at all grateful, I'd be there still, but oh no. They had to make me a big joke for taking the cases that scared them. They cracked wise about the Homeless Shadows, and the Bowlegged Buddha. But after that nutjob with the samurai sword got strangled, they started to twitch whenever they saw a lariat. And don't get me started on the Erotic Fireworks.",
                "I went into private practice, and damned if the crazy crap didn't stick. Not every case--I paid my bills peeping on lonely housewives, or doing routine security checks for small corporations--but every now and again, some other weirdo with a sad story and a copy of The Golden Bough would wash up in my office. Most of 'em were a few Wands short of a Tarot deck, too.",
                "I'll never forget the day Coe Williams came in. She looked bad. Not just uncertain and underslept, but bad. Like a drying-out junkie with no track marks, or a drunk gone sober without the gin blossom nose. She was withdrawing from something, and it wasn't long before she told me what.",
                '"My baby is gone and no one believes me."',
                "She didn't just up and say it, of course. She introduced herself, and I asked if a Coe wasn't a type of fish, and she said her father had been a fisherman, and I asked if she didn't get a lot of jokes and she said most people didn't know the word and, besides, a lot of pleasant afternoons on the lake with her old man made up for it. Normal banter. I hadn't even got The Weird feeling off her, thought maybe she was another one-man woman with a two-woman man, until I asked what her problem was and she told me.",
                'I blinked.',
                '"The father?"',
                '"Gone. Dead, actually." Didn\'t sound like she missed him much.',
                '"You\'ve gone to the police?"',
                '"According to the police, I don\'t have a baby."',
                '"Yeah?"',
                '"Birth records, gone. My obstetrician remembers nothing. The birth certificate is gone from my house. I think they took it when they got him." She was starting to get worked up. "My co-workers don\'t remember me being pregnant. The insurance records aren\'t available."',
                '"Ms.?" I asked gently. "How well do you remember him?"',
                'She flushed red. "I remember enough," she said, but her tone told me just the opposite. "And if I never had him, where did this come from, huh?" With a sudden jerk, she pulled her shirt up, revealing stretch marks and a transverse caesarian scar. I looked away, but not quick enough: I could still tell it was professional--and fairly recent.',
                "\"I know I gave birth! I remember the labor even if I don't remember everything. I'm lactating, dammit! I can't hear another baby cry without feeling him gone!\"",
                '"Memories." My mouth was dry, because this unfortunately wasn\'t as mysterious to me it could have been. "I think I may have some idea what happened here. Your boy wasn\'t born the same day as Stonewall Jackson or Jefferson Davis, was he? Don\'t know? Go find out, go to the library. Before you do that though, get a long dress. Not just a skirt, a full dress, and it\'s got to be blue." I dredged through my mind, trying to remember other symbols, other portents. "Get some moonstones if you can. Spirals are good too."',
                '"What are you talking about?"',
                "\"You're his mother, and that's protected you somewhat. I'm trying to give you some more camouflage. There's a jeweler on Baker street, Wim Stevens. He can help you out. Tell him I sent you.\" I stood up and started to unlock the bottom drawer of my desk.",
                '"Where are you going?" she asked, puzzled and afraid.',
                "I got out my Glock and checked the magazine. When I answered, I hoped my dread wasn't audible.",
                '"I\'m going to Gettysburg."',
            ],
        },
        {
            name: 'WITNESS: STAN ABRONSKI',
            title: 'DAY TRADER',
            paragraphs: [
                "The police don't have a clue.",
                "They think they have plenty. The killer uses acid, they think. They're probably scouring chemical supply records, questioning teachers, searching classrooms. They think the killer does it in the victims' homes, restraining them somehow and then applying the acid in fetishistically precise arcs and patterns. They're looking for fingerprints, footprints, hair. They're looking for connections between a poor black waitress, a real-estate salesman, a local delivery trucker, and a brilliant grad student. Joene Cotes, Charlie DeSoel, Brandon Dell and Myra Rosario. Some person who knows them all, who saw them all. Some connecting factor.",
                "It's right in front of their noses and they haven't got a chance of seeing it.",
                'The pattern is always there, and it is almost always invisible.',
                'Almost always.',
                'Joene Coates, phone number 555-4137. Address, 7 West Willow. DeSoel, phone number 555-4264, 11 Cedar Bluff. Dell, 555-5705, 13 Deerfield Road. Rosario, 555-6633 at 17 Mill Place Southwest.',
                "It's all there. All so obvious.",
                "The last four digits of Coates' phone number add up to 15. DeSoel's adds up to 16. Dell adds up to 17 and Rosario to 18. And the addresses: 7, 11, 13, 17. A litany of prime numbers.",
                "The police are helpless. They'll never find Lorch. He didn't have to be inside with them. He could tear them open with his eyes, peeking through a window, watching with a spyglass. He didn't use acid. He used will and logic and a few false primes in the universal digistructure. Molecules are surprisingly delicate. Change a few constants and they just fall apart. I've never killed anyone with it, but the principle is solid.",
                "All four of them are just points on the curve. He's building a pattern. There will be two more murders before he makes his move. I'll be number seven. A prime, of course. My last four phone digits add up to 21. I live at 27 Fordham Drive.",
                "I haven't worked in days. Half the time I'm at the phone book, looking for the next two victims. Maybe Ian Murdoch, 555-5185 at 19 Sedge Point? Or will it be Maria Racine at 555-1387 at 19 Campbell Court?",
                "There's got to be a third dimension to his pattern. A third axis focusing in on me. But what is it? Birthrates? Driver's license numbers? Altitude of their homes? I've got to find out what it is so I can start building a pattern of my own.",
                "This has gone on too long, far too long. Lorch needs to be stopped. I've got his schedule, and his presence at each of the crimes compels him to adhere to one element of a pattern. I've got some backup elements, too: the victims' middle names all have five letters so far, much like Mr. Trevor James Lorch. If I can find a third element, something that fits after he does the next two, I can beat him at his own game.",
                "The pattern is a prison for us both. But I'm making a gun out of soap.",
            ],
        },
        {
            name: 'WITNESS: LYDIA SOBRETADO',
            title: 'SPECIALTY ANTIQUARIAN',
            paragraphs: [
                "People think time is an arrow that moves relentlessly forward. At least, they think that now. And of course, they're wrong. How many people do you know who've made the same mistakes over and over? Gotten their heart broken by one dark-haired married man whose wife doesn't understand and, six seasons later, taken up with another just like him. Different betrayed wife, different name, maybe a hairier chest, but essentially the same.",
                "Take a step back and you see it with cities. Same short-sighted foolishness, thinking this time the levee won't break, this time the budget won't run out, this time the stock market won't crash.",
                'Nations, even. The same short-sighted treaty-breaking. Is it 1914 or 2001?',
                'The same belief that now is the End of Time, the Millennium, Year-One, Year 666.',
                "In the past, people thought time was a circle. Greek philosophers and Germans. Mayan high priests, all of them believed in a pattern of eternal recurrence. They're wrong, too. Time marches on. Criminals reform, not because of training, but simply because they don't have the stamina for their youthful indiscretions. Last year's sling becomes this year's rifle and next year's terror weapon. New inventions breed new opportunities, new beliefs, new crimes. I can get my knee replaced by one man-made. I can have my identity stolen with a few numbers. I can duplicate myself exactly, if I can find the right shady geneticist.",
                "People miss the obvious, even as they look at it every day. The clock face reveals everything. The arrows of the minutes pierce the cycle of hours, grinding together in unending erotic rhythm. Male time surges into female time, which coos and writhes through seconds and centuries. They are considerate lovers. Sometimes the woman is on top, and then history repeats itself because we don't listen to it, it's drowned out by her cries as she throbs on multiple eon orgasms. But other times the man has his way, exploding into time and redefining epochs. Jesus! Darwin! Jefferson! Edison! Each a unique climax in the great seduction of events.",
                '* We are all suspended within this great frisson. We are the point of contact between male and female time.',
                "Read Hawking. Read Yeats. Read the Tantric sutras. Read Kundera and Dodustov and Dirk Allen. There are pieces of it in all of them. When it's assembled, you can learn how to seduce time yourself, making it stiff or yielding as you require.",
                "Now if you'll excuse me, I have a date at the clock tower.",
            ],
        },
    ],
    whatYouKnowTitle: 'WHAT YOU KNOW',
    whatYouKnowParagraphs: [
        "Religion, in all its mainstream and alternative forms, has got it wrong. Sure, ideas like the Golden Rule and Karma are good ones. There's a lot to learn from all religions.",
        "But they aren't practical.",
        "You believe God is in His heaven? He's sure not returning phone calls.",
        "You follow Buddha or Allah or Shiva? They don't reward you with jack except maybe inner peace, and you can buy that shit downtown for fifteen bucks a pop.",
        'But humanity itself? Belief in humanity pays you back. Karmically speaking, humanity has the loosest slots in Vegas.',
        'This world was shaped by human hands, guided by human will, riven by human strife. We have no one to blame but ourselves, and no one to thank but each other.',
        "We live in the world we deserve, because it's the world we made. This is the world of our desires.",
    ],
    afterlifeTitle: 'THE AFTERLIFE',
    afterlifeParagraphs: [
        "The afterlife is what religion is usually all about, right? So this is the straight dope: the occult underground is just as divided about the afterlife as everyone else. But here's a few things that have come to light.",
        "There are people who can speak with demons. That's what they usually call them, anyway, because every single entity anyone has ever successfully contacted in the afterlife has been evil, to use a loaded term. They may not seem so at first, but they are. Evil. Every last one of them. That doesn't mean they're from the Christian vision of Hell, but they're from someplace and they're pretty pissed about it, whatever it is, so \"demon\" is as good a term as any. Demons are best known for telling lies and trying to take over your body to wreak havoc among the living. Steer clear.",
        "Some think demons are our only contact point with the afterlife because good souls pass on to a better place, and only the bad souls keep in touch. Others think death corrupts the soul as well as the body, that the afterlife is a metaphysical grave in which our identity rots away. Most people in the occult underground just interpret demons according to whatever worldview they've got going on.",
        "Trafficking with demons is not unknown. But they're the supernatural equivalent of ebola virii: you have to know what you're doing to handle them, and even then you can die horribly.",
        "Disturbingly, there are things in the afterlife even demons fear: the cruel ones. We only know about the cruel ones because demons have told us about them, and they're rather biased. The cruel ones could actually be angels, or guardian spirits, or who knows what.",
        'Demons also talk about something called the veil, but their explanations contradict each other. It might be the wall between the living and the dead, or it might be the space between demons and the rest of the afterlife, or it might be where the cruel ones live.',
        "The problem with the straight dope on the afterlife is it all comes from demons. And demons are evil and they lie all the time. But they've apparently got the monopoly on the truth, so people keep trying to shake it out of them. If you're smart, you'll find better things to do with your time.",
    ],
    magickTitle: 'MAGICK',
    magickParagraphs: [
        "Magick changes to suit its times. Every earnest young punk has a theory about how magick works and why it takes the form it has, but there's no professor to grade the papers. No one knows nothing dead sure.",
        "There is a story, though. It's the story of magick. This story is the baseline from which most theories deviate. You gotta know the axis to plot the wave. So the story of magick goes something like this.",
        'Way back in ancient times magick was primal. Most anybody could do it, small time or big time. It was innate, instinctual, like a weird form of breathing.',
        'Then language started getting rigid. Writing made this happen. Magick got less improv and more rehearsed, more codified. Less powerful.',
        'Each society hardened its consensus belief in how things are. Creation myths solidified. Who first made fire. The boy who spat out the oceans. That sort of thing. Magick ritualized and narrowed, weighted down with storytelling and oral traditions and customs of clothing and food preparation and all kinds of garbage. When magick filled up with enough garbage it collapsed into the dogmatic dump of religion.',
        'First thing religion likes to do is turn off the magick spigot, restrict it to the priests and the shamans and the other people savvy enough to join the power structure. Magick for everyone else was little more than prayer, meditation, even superstition. If the religions shared magick with the people, it was for rare ritual events like adulthood or childbirth. People lost magick and replaced it with metaphysics, which is like abandoning your lover so you can masturbate more. Where magick once flowed free and in diverse forms, it now trickled out in a scattered but homogenous drizzle.',
        'Macrosociety--civilization--pushed magick to the fringes. But as the centuries sped by, magick found a friend. When religion got too big and ran short of enemies, it responded by kicking science out of the house. Science and magick found each other in the dark ages and started making out. Alchemy was their first love child, and mad scientists like Isaac Newton saw no distinction between these two great human arts.',
        'The advance of reason brought magick into modernity. Modernist magick in the Renaissance took ritual and made it formula. Occultists drafted laws of magick the way scientists drafted laws of physics, each inspired by the other, minds embracing and exulting in freedom and discovery. Their goals were the same: reproducible results.',
        'It sort of worked. Magick flowered during the Enlightenment and beyond, making converts wherever it bloomed. And the pinnacle of modernist magick was Clockworking, younger sibling to alchemy and the favored child of the twin arts, the cross-breed between naturalism and supernaturalism. The rationality of cogs and gears married the irrationality of magick, and in a symbolic declaration of independence from the past the Clockworkers sacrificed their own memories to fuel their creations.',
        "But then magick stood still. Formalized and hidebound, it ground to a halt as technology rocketed forward. The notion of symbolic sacrifice grew quaint and eventually foolish, given the power available from gunpowder, or steam, or the atom itself. The Spiritualist movement at least offered an alternative to religion in terms of the afterlife, and its mutant cousins started by Mathers, Blavatsky, and Crowley helped open some minds. But they also ladled worthless ornamentation and cosmological onanism on top of the pure truth of what magick really was. By the late 20th century magick was simply irrelevant, and most of it just didn't work anymore. The spark was lost, and as with the decaying religions only the hollow rituals remained.",
        'The American counterculture changed that. The symbolic inversion of the civil rights movement, where outsiders became insiders, fed the varied freedoms of the hippie years that the Spiritualists and the Beats had set in motion. Researchers into ancient cultures helped bring back or reinvent old mystical traditions, and ditched much of the new dogma slathered on by the Victorian mystics. Formula fell first, and ritual followed. Magick got postmodern. It was once again something anyone could create from moment to moment, with their own idiosyncratic symbologies no one else need understand. Everyone could, as they said, do their own thing.',
        'Postmodern magick blossomed in the 1980s, finally reuniting with its instinctual and diverse origins. New forms of magick cropped up everywhere. Old-school occultists gave them names and tried to codify them, but the truth was quicksilver. Magick worked the way each person believed it should, and to hell with what the books said.',
        "Sometime in the early 1990s, it became fashionable to say there was a new wave going on. There was, but it wasn't pretty. What the gloomy 1970s had been to the counterculture, the 1990s were to the occult underground. Power and money got involved in weird ways, creating schisms and rivalries. Murder and betrayal became more common. There was a millennial tension in the air, and a sense that time was running out. People in the occult underground imagined themselves as players at a cosmic poker game, and the pot was the world itself.",
        "Today it's all over the map. A lot of nasty hardcases got whacked in the late '90s by others who were nastier but smarter. The tide of tension has rolled back into the sea of the unknown, and a fresh rain has fallen on the magickal soil. It's a time for new beginnings, for new ways of working magick, and for getting serious about doing something with your life.",
        'People realize they can make a difference. They can change the world. They know magick is both a precious gift and a terrifying responsibility. It remains, as always, the collision point between the human condition and individual will.',
    ],
    adeptsTitle: 'ADEPTS',
    adeptsParagraphs: [
        "There are people who understand magick down to the bone. You could be one of them. If you have an obsessive worldview, a way of seeing reality that most people don't understand, you could have the force of will you need to be an adept.",
        'Adepts practice an advanced, underground form of what some people call chaos magick. They take their personal obsessions, their secret symbols, their idiosyncratic desires, and they use them to work magickal rituals with real results.',
        "But one adept's pleasure is another's poison. Because this magick is so personal, it relies on a passionate, furious adherence to a particular worldview. There are people who work magick based on the complex patterns of their city. Others need to get drunk, to chase the enlightenment that beckons from beyond the fuzz of alcohol. Some get off on money, both for its own sake and for the symbolic power that exists in every transaction. For a few, true control comes from cutting themselves with razor blades, and they can invert that control so it affects the world around them as well. No two adepts are exactly alike, and none can really relate to other systems of magick. Each adept exists in a walled-off reality bubble where their obsessive belief skews everything in unpredictable but symbolically coherent ways.",
        'Adepts swim against the flow of reality. They believe bizarre, illogical things and they do so with more passion that most people can muster for believing the obvious. It is this contrary effort that gives them their power. By defying reality with unbounded faith, sundering it with paradox, and battling it with behavior they can win limited fights against it. They can push back the boundaries of what is and colonize the territory as what I will.',
        'The mundane world does not make sense to adepts, in very personal and profound ways. To those who find power in drunkenness, sobriety is disorienting and threatening. The adepts who work magick with their blood and skin are frightened by the concept that ideas could exist independent of flesh. Being an adept is not a job, like that of a janitor or a forklift operator. It is what you are.',
        "To be an adept, you must filter every observation and every situation through an arcane kaleidoscope. Your obsession is so deep you think in symbolic magickal terms 24-7. It's the only way you know how to live.",
    ],
    avatarsTitle: 'AVATARS',
    avatarsParagraphs: [
        "Not everyone in the occult underground is an adept. Most aren't, in fact. Some take a different course. They are less obsessive, more deliberate. They dip their bowls in the waters of the mass consciousness, panning for archetypal roles that the entire population of the planet has invested with its will. If most people are law-abiding citizens of the cosmos, and adepts are its purse-snatchers and stickup men, then avatars are its welfare cheats and embezzling bureaucrats. They exploit the rules instead of breaking them.",
        'When they succeed, they can walk the path of archetypes like the Warrior, the Pilgrim, or the Masterless Man. As long as their behavior aligns with the mass conscious image, they are avatars, and they gain magickal powers associated with their archetype.',
        "Every archetype is like a story. People who know the story and who help the plot along can cash in on the predictable ending. They can wear their red cloak into the forest, confident the woodcutter will be along to kill the wolf. Pick your wolf, don't cloak, and start walking the path through the forest of the collective unconscious. The longer you walk the path, the more powerful you become. If you stray, your power ebbs.",
        "Avatars can be hypocrites. They need not be obsessed with this persona, for a persona is all it is. It's a suit of clothes, an attitude, a set of symbolic behaviors that attune them to the power inherent in the world at large. They are going with the flow of reality, not standing against it. At a performance of Hamlet, the audience does not care if the actor in the title role is genuinely conflicted. They only care that he demonstrate the conflict. So too the cosmos.",
        'Yet avatars need not be hypocrites. There are those who are fully sincere. The red cloak they wear is their own skin, and they know no other path through the woods. They are closer to adepts than the rest of their flock, except they believe their worldview is shared by reality itself. Many of these avatars are devout followers of African-influenced spirit religions (like Voudoun, Candomble, or Santeria), or saint-worshipping offshoots of Christianity, or some other totem-spirit style of belief. The core archetype they follow is glimpsed through the mask of Erzulie Dantor or Saint Patrick or Coyote, and they believe their powers descend through the elevator of religious faith.',
        "But the majority of avatars have a different approach altogether. They are ignorant avatars, those whose normal actions lead them to follow the path of an archetype and avoid its taboos. They have no idea that they're walking a path, or even that a path exists. They can't see the forest or the trees. They occur because the only way an archetype becomes an archetype is if millions of people accept it unconsciously. And when an idea is that widespread, it has a significant chance of being practiced in pure form but at random. But ignorant avatars rarely advance far along the path, for the higher levels of avatar power require more dedicated behavior.",
        'There are rumors of a greater kind of avatar, of a point at which you actually become the archetype incarnate and leave your humanity behind. But there are rumors of lots of things.',
    ],
    otherMagickTitle: 'OTHER MAGICK',
    otherMagickParagraphs: [
        "Magick doesn't stop there. It's the cheat code of the universe, the shortcut between will and action. You've heard of people who have artifacts, physical items that have acquired a distinctive magickal bent their possessor can exploit. Others you've met spend all their time pursuing rituals, old-school magick spells from modernist times that litter the footnotes of human history. Most rituals do nothing, relics of a time and a belief that have passed. But some still hold power usable by the credulous, while others are traps for the unwary.",
    ],
    dukesAndCabalsTitle: 'DUKES AND CABALS',
    dukesAndCabalsParagraphs: [
        'The occult underground is more than magick. It is also people, the mystic wanderers among hidden landscapes--the people whose ranks you have joined. The common slang for lone operators in the occult underground is duke.',
        'Dukes are fervent, fixated, and highly motivated. They quest for secrets and they keep the ones they find, for a secret loses its power when too many know it.',
        "Secrets make them dangerous. It is said that two can keep a secret, if one of them is dead. The history of the occult underground is littered with the battered and the slain, starry-eyed visionaries and steely psychos alike, people who died on the long march towards their desire, victims in the children's crusade of enlightenment.",
        'Even microbes work in teams. Dukes are no different. They hook up with others who have similar goals, or similar beliefs, or similar perversions. These groups are known as cabals, and while there are hundreds, maybe even thousands of cabals, there are some that most everyone in the occult underground has heard about.',
        "There's the Sleepers. The bogeymen. The self-appointed watchdogs of mystic society. They want magick to stay underground, so they cull punks who can't keep the mojo in their pants. If you make too much noise, if you try to go public, if you melt a cop's face in broad daylight, you get a visit from these guys. They might let you live, they might kill you fast, or they might make such an example of you that your name becomes slang for misery. They've been around for hundreds of years, longer than any other cabal. No one lasts that long unless they're good at what they do. Don't fuck with them.",
    ],
    cabalsDetailTitle: 'MAJOR CABALS & KNOWN GROUPS',
    cabals: [
        {
            name: 'The Sleepers',
            description:
                "The self-appointed watchdogs of mystic society. They want magick to stay underground, so they cull punks who can't keep the mojo in their pants. If you make too much noise, if you try to go public, if you melt a cop's face in broad daylight, you get a visit from these guys. They might let you live, they might kill you fast, or they might make such an example of you that your name becomes slang for misery. They've been around for hundreds of years, longer than any other cabal. No one lasts that long unless they're good at what they do. Don't fuck with them.",
        },
        {
            name: 'The New Inquisition',
            description:
                "They have bought their way to the status the Sleepers earned. Some say they work for the U.S. government, or for the Catholic Church, or even for Bill Gates. Whatever their story, they have money and talent and an agenda nobody understands. They send out teams of adepts, computer hackers, assassins, and other specialists. They're not afraid to kill people, steal magick, and generally burn their way through the occult underground to get whatever they want. But they're also professionals, in that old-time Mafia sort of way: you can deal with them if you're smart and play fair. It's the people that cross them who get nailed. These guys turned up in the early 1990s, and their hit squads are legendary: stone-cold freaks in raincoats and surgical masks who use silenced weapons to take people out.",
        },
        {
            name: 'Mak Attax',
            description:
                "The geeks in Mak Attax used to be everyone's favorite punch line. They're a bunch of idealists who probably voted for Nader. Their gag is they all work minimum-wage jobs for the world's biggest fast-food franchise, which they swear is somehow tied into ley lines or some other bullshit. Subvert from within, you could say. They're trying to bring about a magickal renaissance or change the world or make everyone vegetarian, depending on which of them you ask. They do this by pumping magick into the food, so that normal people get a little juice. The reason why they aren't a punch line anymore is because they hijacked New Year's Eve Y2K and pulled off the biggest magick act in the history of the world--or so people say. The Maks keep their mouths shut about just what they did, but their cred sure went way up. They're earnest and hopeful and probably deluded. Join them, exploit them, or fight them, but don't ignore them.",
        },
        {
            name: 'Sect of the Naked Goddess',
            description:
                "On its own very weird trip. They're mostly women, but not all. They worship some kind of Goddess, and try to recruit people to join them. They would just be yet another new-age group except that their Goddess really exists, or so the story goes. In the late 1990s this bootleg videotape started floating around that was raw footage from a porn shoot. This woman is getting down with two jocks when suddenly she turns into blinding light and vanishes. It's the freakiest damn thing you've ever seen, so freaky that just watching it weirds you out in a life-changing way. That woman is the Naked Goddess, and the tape shows her ascension into Heaven (or whatever). The Sect is based in Chicago, but they've been expanding across the country. Just what they're really up to and what they truly believe is a mystery to you.",
        },
        {
            name: 'Agents of Renunciation',
            description:
                'Free-ranging groups said to turn your identity inside-out, but nobody knows why--maybe just for shits and giggles.',
        },
        {
            name: 'Church of Death Triumphant',
            description:
                'Based in Los Angeles, who are either a bunch of loser pervs or the bringers of the apocalypse.',
        },
        {
            name: 'The Sternos & Fellowship of Bad Traffic',
            description:
                'San Francisco is divvied up between these two opposing forces.',
        },
        {
            name: "Stealin' Dan McKay & Neil Brinker",
            description:
                "The midwest is mostly known for these lone, legendary dukes. Brinker is known as 'the lucky loser.'",
        },
        {
            name: 'The Freak',
            description:
                'Something that haunts wet dreams and nightmares from Milwaukee down to Gary, Indiana.',
        },
        {
            name: 'Vis Valetudo',
            description:
                'In St. Louis, a group that worships angels, drinks their own pee, and can cure cancer through deep-tissue massage.',
        },
        {
            name: 'The Eye-Biting Man',
            description:
                "Murders unchecked throughout the northern U.S. and southern Canada, if he's not just an urban legend.",
        },
        {
            name: 'The Freebusters',
            description:
                "Based in Oregon, they would be easy to dismiss as a pack of drippy comsymp hippies if they hadn't taken down the New Salem Coven with what seems to be a combination of sympathetic magick, rattlesnake venom, and spleen-crushing Kung Fu.",
        },
        {
            name: 'Ordo Corpulentus',
            description:
                "An Austin-based group; they keep getting fatter while their enemies disappear. No one is quite sure what's going on.",
        },
        {
            name: "Heaven's Devils",
            description:
                "A cycle gang that gets their kicks on the Route 66 spur in New Mexico, claiming they're rumbling demons for Jesus.",
        },
        {
            name: 'The Juice Bar',
            description:
                'A hotline to the afterlife in New Orleans, home to no-shit Voudoun.',
        },
        {
            name: 'Bone Pirates',
            description: 'A ritually priapic cabal operating in Tampa Bay.',
        },
        {
            name: 'The Jinxes',
            description:
                "A nail-tough cabal dominating Maine's fishing industry.",
        },
        {
            name: "Satan's Chosen Temple",
            description: 'A prominent group established in New Jersey.',
        },
        {
            name: 'Rose Cranston Crowne & Bony Toni Marconi',
            description:
                'A couple of NYC adepts worth the name, both tough (or stupid) enough to use their real names. Besides them, NYC has been a magick wasteland ever since the Sleepers took the mojo out of it decades ago.',
        },
        {
            name: 'Classic Legends',
            description:
                'Old-school legends that mostly crackpots credit, including alleged undying dukes like Nicolas Flamel, the Grail Knights, Cagliostro, the Eight Immortal Sages, or le Comte de Saint-Germain. And some joker always brings up the goddamn Illuminati.',
        },
    ],
    occultMainstreamTitle: 'THE OCCULT MAINSTREAM',
    occultMainstreamParagraphs: [
        "The occult mainstream exists anywhere there's a New Age bookstore. People who attend psychic fairs, consult palm readers, remodel their house for good feng shui, get treated by psychic surgeons, read books by Carlos Castaneda, Kenneth Hite, Dirk Allen, and Trevor Ravenscroft, or have their auras cleansed by crystal-wavers--they're the occult mainstream. So are those who believe in faeries, angels, vampires, or Ramtha. Satanists, Raelians, and Wiccans are all charter members. If you've accepted the paranormal into your life, you're in the occult mainstream.",
        "What separates it from the occult underground is that in the occult mainstream, nobody knows jack about adepts and avatars and cabals. They don't know any magick that produces practical results. They've got their own thing going, but it ain't the real thing.",
        "There's probably a thousand people who have fooled around with Milton Bradley's Ouija for every one person who's successfully cast a ritual or found a school of magick. But the occult underground moves within the occult mainstream all the time, like a small darting fish in a big ocean. You will too. Here's why.",
    ],
    mainstreamSubSections: [
        {
            title: 'PROTECTIVE COLORATION',
            paragraphs: [
                'Poisonous snakes like tall grass because it keeps them hidden. Those in the underground like moving in the mainstream because they meet people who don\'t flinch at topics like "Thelemic Rituals" and "Alchemical Fusion." The underground has more misfits and obsessives than any Star Trek convention could ever boast, and some of them use the mainstream to figure out what society expects normal occultists to act like. They imitate the guy with the pendulum and the tie-dye shirt so when the cops want to know who\'s been digging up the graveyard, they lump the occult hardcore in with the occult mainstream and keep looking.',
            ],
        },
        {
            title: 'CANARY IN THE COAL MINE',
            paragraphs: [
                "Underground dukes who are drawing heat should keep ties with the occult mainstream. That way, when the FBI stops by the Sacred Pyramid Bookstore to ask about weird customers, you get the word as fast as the crystal-wavers do. Pretend you're all in it together.",
            ],
        },
        {
            title: 'LOOKING FOR LUKE SKYWALKER',
            paragraphs: [
                'Aspiring underground Yodas in search of willing Lukes can find them in the occult mainstream. Worshippers, followers, acolytes, apprentices, or household slaves are yours for the asking if you can do a little razzle-dazzle.',
            ],
        },
        {
            title: 'NEEDLE IN THE HAYSTACK',
            paragraphs: [
                "Looking for somebody who knows what's what, or maybe just has a wild talent you need to borrow? You're better off trolling the occult mainstream than you are the public library or the Rotary Club.",
            ],
        },
        {
            title: 'NOOKIE',
            paragraphs: [
                "If you've slept your way through the punks and the rockers and the goths, you can still look for disposable love in the occult mainstream. It's where you find people who get turned on by magickal fervor instead of sitcom punch lines. Linger there a while: it's the last stop before Man From Atlantis fans.",
            ],
        },
    ],
    occultUndergroundTitle: 'THE OCCULT UNDERGROUND',
    occultUndergroundParagraphs: [
        "This is where the real action is. It's the loose network of people who know about rituals, cabals, and genuine power. They've seen magick up close and personal, they know there's more to this world than the cross and the crescent, and they have some ideas about the way things oughta be.",
        "But there's no membership card, no employee manual. Like conspiracy theorists or UFO watchers, hardly anybody agrees on anything. The occult underground is divided along all kinds of lines: different gangs of course, but there's cliques that ignore cabal lines. There are divisions regarding cosmologies, the true nature of magick, and whether or not there's really a Saint-Germain. Any one person in the underground can hang with several divisions at the same time. It's a three-dimensional Venn diagram where everything overlaps but nothing stays static.",
        "It does nobody any good for a group of like-minded weirdoes to just take their toys and go home. Even when they're riven by discord, people in the occult underground stick together. Here's why.",
    ],
    undergroundSubSections: [
        {
            title: 'COMMUNITY POLICING',
            paragraphs: [
                "If you think you're going to be up against the wall if the squares ever wake up and smell the freakshow, you've got a vested interest in supplying deodorant to the other freaks. Members of the underground with little in common work together when it means self-preservation. Otherwise the Sleepers might do it for you. You really don't want that.",
            ],
        },
        {
            title: 'FACING THE UNNATURAL',
            paragraphs: [
                "People in the underground are most likely to recognize unnatural phenomena for what they really are, and with the psychological benefits of exposure they're the best equipped to deal with them. If Ghostbusters actually existed you could call them, but instead you're stuck doing it yourself.",
            ],
        },
        {
            title: 'BARTER',
            paragraphs: [
                "A pornomancer can't do jack with JFK's coffee mug, but a boozehound sure can. Info and artifacts circulate within the underground, a shadow economy of symbols and portents.",
            ],
        },
        {
            title: 'GOOD FENCES',
            paragraphs: [
                "Knowing that the teenage spastic with the skateboard can turn your insides to jelly is helpful the next time he dents your car. When everyone knows what's what, you're all safer from each other.",
            ],
        },
        {
            title: 'BRAGGING RIGHTS',
            paragraphs: [
                "Your mom probably doesn't give a shit that you just copped a major charge or found The Six Eyes of Samuel Lewis. Maybe your obsession feels a little bit hollow if there isn't somebody around to appreciate what a glorious monster you are. In the underground, you can harvest the admiration or fear of the only peer group you truly respect.",
            ],
        },
        {
            title: 'LONELINESS',
            paragraphs: [
                "Simply put, it's hard to follow an occasionally self-destructive belief system all by yourself. Normal folks just don't understand why you're hammering nails into your sinus cavity, or spending all your money on rare books you can't even read, or why you can't miss that rerun of Ally McBeal even though you've seen it five times already. Other people in the underground may seem weird or spooky or just plain wrong, even to you, but at least they pony up for your next rent party.",
            ],
        },
    ],
    underUndergroundsTitle: 'UNDER-UNDERGROUNDS',
    underUndergroundsParagraphs: [
        "The two biggest circles in the occult underground are those occupied by adepts and by avatars. Each side has its own view of the way the world works, and of course they're both right in limited ways. Really, each is its own underground.",
    ],
    adeptUndergroundTitle: 'THE ADEPT UNDERGROUND',
    adeptUndergroundParagraphs: [
        "Many adepts are weird, kooky recluse types. They're the crazy old man down the street, or the burnout who lives in a rusting school bus up on the ridge. They have their warped worldview and their freak obsession and they just do their own thing, getting more and more screwy until they run out of heart medicine.",
        "They don't matter. Not unless you hit a baseball through their window, as it were, in which case they get ornery fast. Don't poke them with a stick and they keep to themselves.",
        "But the rest tend to be more social, especially if they live in cities. Certainly their friends are people whose lifestyles fit their obsessions. Booze mages kick back with other hard drinkers, not adepts bent for history or underwear. Drug alchemists move in the drug scene and chance enchanters haunt floating poker games. Adepts with different obsessions just don't have a lot in common unless an agenda or obligation takes hold. There's some overlap, but it's not like they get together every month and argue over bylaws and who brought donuts last time. Still, urban adepts do seek out others of their kind for the same reasons everyone in the occult underground does. But because of its transgressive, obsessive nature the adept underground is characterized by gossip, suspicion, and posturing.",
        "Occasionally, of course, genuine friendships develop. Even more rarely, a city's adept underground has a majority of members who are secure enough to eschew petty politicking and secretiveness. (San Francisco used to be like that.) These lucky cities develop undergrounds that are genuine societies: groups of people who spend time together because they want to, because they have similar goals and values, and because they leave meetings feeling better than they entered them. But such cities are few and far between.",
    ],
    avatarUndergroundTitle: 'THE AVATAR UNDERGROUND',
    avatarUndergroundParagraphs: [
        "Conscious avatars hook up as often as adepts do, and maybe moreso because avatars on the same path are likely to have more in common than adepts in the same school. Adepts tend to develop their obsessions in childhood, and even two adepts who see the world through the same goggles can have radically different attitudes and behaviors. The subtle nature of most avatar powers and the less-extreme behaviors most paths require also make it easier for avatars to blend in with normal society. With less need to hide from the teeming masses--and, by extension, the Vatican's rumored murder patrols--they also feel less need to hide from one another.",
        'Local avatar undergrounds aggregate according to how the avatars perceive the source of their powers. Adherents to Santeria form their own little zone, and so do South American alt-Catholics. They may act out perceived rivalries between their perceived patrons, but are rarely overtly violent and destructive.',
        'In some places, avatars believe their powers come from a specific goddess or god. That makes anyone following "false" gods an enemy to be dealt with in a harsh and possibly permanent fashion.',
        "Still other avatar groups say they're psychics who are attuned to aspects of Jung's collective unconscious. They don't have religious motives for their activities, but they may be just as vindictive as those who believe they've got a divine mission.",
        "One particular social danger for avatars is that, as they rise in power and get closer to the archetype, they come to rely on it more and more as the shape of their own identity. Consequently, when they perceive something as a threat to their archetype they're likely to consider it a direct and personal threat to themselves.",
        'Low-level avatars are more likely to get along than those at the top of their game. For some reason, powerful avatars have a very hard time sharing the path.',
    ],
    competingUndergroundsTitle: 'COMPETING UNDERGROUNDS',
    competingUndergroundsParagraphs: [
        'The adept and avatar undergrounds overlap within the larger occult underground, and even within the still-larger occult mainstream. But they rarely recognize each other as disparate traditions, one based on transgression and the other on adaptation. Each is far more likely to see the other as a flawed or retarded version of itself.',
        "Adepts who encounter avatars are likely to consider them fellow adepts. They can transgress reality, right? Or at least manipulate it to their advantage. If an avatar tells an adept her theories about the radio-like attunement of channel powers, the adept is unlikely to take that at face value. He's likely to pityingly regard the avatar as someone who has kind of learned some half-baked school of magick with very few effects.",
        "Similarly, an avatar usually sees an adept as someone who's following a really weird archetype and who has delusions about a bunch of extra nonsense being necessary--the equivalent of a Blavatsky or a Crowley. To the avatar, the adept's own ego is standing between her and the cosmic power that the avatar can more readily tap.",
        "All this assumes that a mystic practitioner of either stripe would be forthright and open about his power. That almost never happens. Secrecy is power, and revealing any information that someone might use to deduce your weaknesses or limitations is an act of great trust or great foolishness. It's why Achilles never told anybody about his bum ankle.",
        "Consequently, most people in the underground are very secretive about how their personal magick works. Not only do avatars and adepts rarely understand each other's true nature, very few adepts are able to understand other adepts if they're from different schools. Similarly, avatars who encounter other avatars often conclude that the stranger has a distorted or mistaken understanding of the observer's own archetype. They may not even imagine that there are other archetypes just as powerful as theirs.",
    ],
    clawsOfTigerTitle: 'THE CLAWS OF THE TIGER',
    clawsOfTigerParagraphs: [
        "You and three of your worst enemies are in a room together, and your enemies all hate each other, too. You're ready to cut loose and settle scores. But there's a sleeping tiger on the floor between the four of you, and none of you can leave.",
        "That's the situation for the occult underground. There's all kinds of groups out there. The weak ones want what the strong ones have. The strong ones aren't big on sharing. The small ones want to be big, and the big ones want to be secret. Almost every group has a reason to think the other groups are evil, deluded, dangerous, envious, or simply annoying.",
        "Then there's the tiger, snoozing on the floor. Sometimes its nostrils flare, scenting fresh meat. Sometimes it yawns, revealing a set of death-chisel teeth.",
        "The tiger is the clueless general public. Right now, the public hears about magick and thinks of David Copperfield. But if anyone gets too careless, the tiger is going to wake up and all the occult groups put together couldn't stop the public from making them all into tiger snacks.",
        "That's why the Sleepers do what they do. That's why the occult underground is an underground. That's why smart dukes do it in the dark.",
        "Don't believe in the tiger? You don't have to because the tiger believes in itself. Here's what happens when it wakes up.",
    ],
    timeline: [
        {
            year: '186 B.C.',
            location: 'Rome',
            description:
                'Senate reacts to rumors of magick use and cannibalism by Dionysian cults; executes at least seven thousand Bacchantes.',
        },
        {
            year: '1307',
            location: 'Paris, France',
            description:
                'Knights Templar arrested and executed for alleged sorcery and heresy.',
        },
        {
            year: '1513',
            location: 'Geneva, Switzerland',
            description: '500 accused witches burnt.',
        },
        {
            year: '1586',
            location: 'Trier, Germany',
            description: '120 accused witches burnt for prolonging the winter.',
        },
        {
            year: '1621',
            location: 'Heidelberg, Germany and Paris, France',
            description:
                "Suspected 'Rosicrucians' stoned by mobs; philosopher Rene Descartes narrowly escapes mob justice in 1623.",
        },
        {
            year: '1628',
            location: 'London, England',
            description:
                'Accused sorcerer John Lambe stoned to death by a mob.',
        },
        {
            year: '1645',
            location: 'Chelmsford, England',
            description:
                "Nineteen accused witches hanged by self-appointed 'Witch-Finder General' Matthew Hopkins.",
        },
        {
            year: '1651',
            location: 'Niesse, Silesia',
            description: 'Forty-two accused witches burnt alive in an oven.',
        },
        {
            year: '1666',
            location: 'Westminster, England',
            description:
                'Astrologer William Lilly questioned by Parliament for predicting the Fire of London; narrowly escapes execution.',
        },
        {
            year: '1680',
            location: 'Paris, France',
            description:
                'Thirty-seven executed and 146 imprisoned after a three-year investigation by the Paris secret police into Black Masses and witchcraft covens reaching into Versailles itself.',
        },
        {
            year: '1692',
            location: 'Salem Village, Massachusetts',
            description: 'Nineteen accused witches hung.',
        },
        {
            year: '1727',
            location: 'Serbia',
            description:
                "Accused vampires murdered throughout the country; similar 'vampire panics' strike Istria, Slovenia, Hungary, and East Prussia.",
        },
        {
            year: '1844',
            location: 'Carthage, Illinois',
            description:
                'Mormonism founder and angelic contactee Joseph Smith lynched by angry mob.',
        },
        {
            year: '1941',
            location: 'Berlin, Germany',
            description:
                "Hitler orders all astrologers, Freemasons, and other occultists into the camps, fearing astrological influence on Hess' defection.",
        },
        {
            year: '1945',
            location: 'Warwickshire, England',
            description: 'Alleged witch Charles Walton killed.',
        },
        {
            year: '1948',
            location: 'St. Andre-de-Briouse, France',
            description:
                'Alleged witch Leon Bunot killed by a fearful neighbor.',
        },
        {
            year: '1949',
            location: 'Quito, Ecuador',
            description:
                'Five people are burned alive in a radio station after a War of the Worlds hoax is broadcast; eleven others badly injured.',
        },
        {
            year: '1991',
            location: 'Chicago, Illinois',
            description:
                'Romanian secret police murder leading scholar of magick Ioan Culianu.',
        },
        {
            year: '1998',
            location: 'Java, Indonesia',
            description:
                "More than two hundred people lynched as suspected 'ninja sorcerers' by angry mobs.",
        },
    ],
    whatYouHearTitle: 'WHAT YOU HEAR',
    whatYouHearParagraphs: [
        "People in the occult underground like to talk. Sometimes they're even telling the truth:",
        "There's a woman in Louisiana who deals in eyes. She can change your sight. You want to see the world like a child again? Or, maybe you'd like to not have seen something?",
        "Those games kids play--'step on a crack' and all that--are actually rituals that do stuff, but you've really got to believe in them. Kids believe in them, but don't know what the rituals really do. That's why kids can survive all kinds of troubles that would rack up an adult.",
        "The best seer in America is a woman who lives in the redwoods in California. She's called 'the owlwoman' and she can tell what's going to happen to you if you bring her three live mice.",
    ],
}
