export interface AvatarChannel {
    range: string
    description: string
    example?: string
}

export interface ArchetypeData {
    name: string
    attributes: string
    taboos: string
    symbols: string
    masks: string
    history: string
    realmComponents?: { land: string; followers: string } // specific to True King
    channels: AvatarChannel[]
}

export interface AvatarsIntro {
    title: string
    chapterNum: string
    introParagraphs: string[]
    archetypesDescription: string[]
    avatarsDescription: string[]
    becomingAnAvatar: string[]
    archetypeFormat: {
        attributes: string
        taboos: string
        masks: string
        symbols: string
        history: string
        channels: string
    }
}

export const AVATARS_INTRO: AvatarsIntro = {
    chapterNum: 'CHAPTER ELEVEN',
    title: 'AVATARS',
    introParagraphs: [
        'You live in harmony with the cosmos, acting in accordance with what is and what will ever be. Where adepts use the force of their will to bend reality to their obsessed vision, avatars like you move within the will of the cosmos, harnessing its natural power and riding the wave that flows from the heart of the world.',
        'In the short term, adepts are often more powerful. This power is an illusion. Like that of civilization, adept power is temporal.',
        'In the long term, you rule. Your power is true. Like that of faith, avatar power is eternal.',
        'Reality demands far less of you than adepts demand of themselves. They believe there is no joy without suffering, no price without pain. You know the truth: swimming against the river gets you nowhere, but swimming with it puts the entire channel at your service.',
        'Go with the flow.',
    ],
    archetypesDescription: [
        "Six billion people can't be wrong. All of our minds, churning away and interacting with each other, do their best to make sense of the world. Our brains rely on pattern recognition to pull meaning from the vast quantity of data our senses deliver. We know faces better than names, can pick our children out of a crowd, understand what it means when water falls from the sky because it's happened before.",
        'The strongest, truest patterns we recognize are archetypes. These are human personalities and roles that are common to every culture, and they are understood so profoundly that they are a universal conceptual language. Anyone can pantomime the shaking fists of the Warrior, cradle the imaginary infant of the Mother, mimic the steady walk and far gaze of the Pilgrim. Every culture has different names for these roles, but their meaning burns clear with symbolic purity.',
        'There are many, many archetypes. They are invested with the power of mass consciousness, the product of billions of people thinking about them every day without even knowing it. We make them more potent with every thought.',
        "They are not gods. They are the creation of humanity, and they retain their vitality only as long as we give it to them. If they are not obedient to us, they are at least true to themselves. They are loyal to what we made them. The force of the Warrior's presence in the minds of humans may shatter peace treaties, blow up school buses, and kill presidents, but it is not because the Warrior hates us: like the faithful dog who drools on your slippers, the Warrior only does what the Warrior knows to do.",
        'For they truly are presences. They do have power. They can walk among us. And the human face they wear is no mask, no mask at all.',
    ],
    avatarsDescription: [
        "The face of the archetype is your face. You are an avatar, one who walks the path of an archetype and behaves in accordance with its role. You mimic it, the way impressionists mimic the voices and mannerisms of celebrities. A talented impressionist gets on national television and builds a career out of diligent replication. A talented avatar swims with the river of the archetype's power and is pulled by its cresting current into the deeps of magick.",
        "Many avatars walk the archetypal paths and do not know it. Because they are not aware of the path they walk, they often stray. They are unable to access much of the archetype's magick because of this. Straying from the path, behaving in a way that the archetype would not, violates the taboos of the archetype. The fewer taboos you break, the truer to the path you are, and the more of the archetype's magick you can access.",
        'Archetype magick takes the form of channels. Channels are the magickal powers you wield as an avatar of the archetype you follow. Each archetype has four channels.',
        'Some avatars know they walk a path but they know it in a different context. Rather than following an archetype, they follow one of its masks. A mask is a cultural identity that is magickally synonymous with an archetype. In India, a devout follower of Kali actually walks the path of the Executioner. The mask can provide a different set of symbols and even taboos that make sense for the avatar in his cultural context.',
        'Other avatars know exactly what they are doing. They understand the invented pantheon of archetypes, and have carefully chosen the one they follow. They move steadily along the path, unlocking the greater channels.',
        'There are rumors of avatars who have found a fifth channel, and undergone an epiphany that transmutes their lives into conscious, free-will allegories for the archetypes they serve. Some call these avatars godwalkers, but you have never met one. If they truly exist, they operate at a level of mystic behavior that you can now barely imagine.',
        'And beyond that? The sky is the limit.',
    ],
    becomingAnAvatar: [
        'You can begin the campaign as an avatar. But if instead you wish to become one over time, this is how it happens.',
        "Choose an archetype you want to embody. Fourteen examples are given in this chapter: The Demagogue, The Executioner, The Flying Woman, The Fool, The Masterless Man, The Merchant, The Messenger, The Mother, The MVP, The Mystic Hermaphrodite, The Pilgrim, The Savage, The True King, and The Warrior. You may also design your own with the GM's approval.",
        "Unlike the process of becoming an adept, stepping onto the archetype's path requires no personal upheaval, no usurpation of identity. It is simple and natural, in harmony with the cosmos, and is about as difficult to begin as it is to learn to ride a bike.",
        "You don't have to believe in the archetype's agenda. Where an adept is Hamlet, you are an actor playing Hamlet. You know there are other characters out there, other archetypes, and the path you walk is but one of many. The archetypes do not demand servitude. They merely reward loyalty.",
        'To start walking the path, you must spend one month not breaking any taboos of the archetype you have chosen. At the end of the month, you gain the appropriate Avatar skill as a Soul-based skill, such as Avatar: The Warrior or Avatar: The Fool. It does not have to be your obsession skill, and it does not have any cherries for rolling matches. You can only have one Avatar skill at a time, but if it reaches 0% then you can start over with a different one if you wish.',
        'You begin the Avatar skill at 1%. For each week that you strictly respect your taboos, you gain another 1 point. If in any week you violate taboo, you lose 2 points from the skill. This continues until your Avatar skill is at 11%, at which point you stop gaining points from time and start gaining them by spending experience points. You have now internalized the behaviors of the archetype sufficiently to integrate them into your daily life.',
        'From then on, your Avatar skill only goes down if the GM believes you have violated taboo or otherwise betrayed the archetype. This usually means the loss of 1 Avatar skill point, but it can be up to 3 points for a strong violation.',
    ],
    archetypeFormat: {
        attributes:
            'Attributes: These are the traits this archetype embodies and represents. The closer your actions are to these behaviors and descriptions, the closer to the archetype you are.',
        taboos: "Taboos: These are the things that absolutely don't fit with this archetype. If you do any of these, you're in danger of having your skill level knocked down at the end of the session.",
        masks: 'Masks: Beings in various religions and cultural traditions who embody that archetype. The avatar may be an active follower of the mask while being ignorant of the archetype who wears it.',
        symbols:
            'Symbols: Certain objects, colors, or mystic concepts are associated with each Archetype. The more of these you have around you, the better.',
        history:
            'Suspected Avatars in History: Famous and successful people often get that way by tapping into the power of archetypes (either consciously or by dumb luck).',
        channels:
            "Channels: The good stuff--what the skill lets you do. The higher your Avatar skill, the more channels you can access. If your attunement is slight, you can only influence reality a little bit. If your attunement is strong, you can do a whole lot more. In game terms, the four channels each kick in at different levels of skill. If your skill is only at 10%, you can't use anything but the lowest channel. Once you reach 51%, you can use the second channel, and so on.",
    },
}

export const ARCHETYPES_DATA: ArchetypeData[] = [
    {
        name: 'THE DEMAGOGUE',
        attributes:
            'People want answers. The Demagogue provides them. The priest who inspires generosity and compassion in his parishioners may be channeling the Demagogue; so may the bigot on the internet, blaming economic woes on the Jews or the Communists. The essence of the Demagogue is to provide a convincing explanation. Not necessarily a true explanation, or one that the Demagogue believes in, but one that makes superficial sense and appeals to the interests of the listener. The power of this archetype lies in its ability to inspire belief and spur people to action. When used with foresight and wisdom, it can build communities, ease the tensions of hatred, and push people to greater exertions. When used selfishly, it can start wars, cripple societies, and turn ordinary people into a savage mob.',
        taboos: 'Whatever doubt the Demagogue might feel, no matter what reservations might plague him privately, the Demagogue never admits he was wrong, especially not in public. There can be weaseling ("It now appears that I was given incorrect information--but the basic premises of my ideas are still as logical and rock-solid as ever...") and waffling ("Oh, you misinterpreted what I said. Here\'s what I meant...") but any show of ideological softness is a break with the archetype. This doesn\'t mean the Demagogue can\'t change his position or contradict himself. Far from it--all it means is that each change and contradiction has to be presented as the logical consequence of what went before. If you said the Information Superhighway was bad last Thursday and now you\'re saying it\'s good, that\'s not a problem. You have many options. One is to explain that what you said last Thursday was deliberately misinterpreted by your enemies (the CIA, a crypto-fascist political conspiracy, the bleeding heart liberal press, whoever). The other is to simply bull your way through: "My position on the Information Superhighway has not changed, and I will not stand for these smears and accusations!"',
        symbols:
            'Any national flag or seal can serve as a symbol for the Demagogue. The animals associated with this Archetype include the eagle and the parrot. Demagogues are widely known for their use of slogans, and they are tied to locations where they can stand higher than an audience and speak--pulpits, soapboxes, balconies in front of a courtyard, etc.',
        masks: 'Taliesin (Celtic), St. John Chrysostom and St. Paul (Christian), Hermes Argeiophontes (Greek), Loki (Norse), Martin Luther (Protestant), Ogun-Jaco or President Clermeil (Voudun)',
        history:
            'Senator Joe McCarthy is widely believed to have channeled The Demagogue (some say deliberately). Adolf Hitler almost certainly did, as did Winston Churchill.',
        channels: [
            {
                range: '1%-50%',
                description:
                    'At this level, the Demagogue can make minor adjustments to the world-view of those around him. It takes about fifteen minutes to half an hour to really "explain things," but after this one-on-one conversation, the Demagogue can make a roll against his Avatar skill. If the avatar is trying to influence someone\'s opinion, this roll is resolved just like a Charm or Persuasion skill. However, it can also be used to prepare someone for psychological trauma. Suppose a Demagogue sits down with you and explains that in pursuit of the Cause, you may be required to make the ultimate sacrifice for the greater good, you may be called upon to give your very life or take life from another, blah blah blah... You leave the conversation feeling prepared for violence, and as a consequence, you automatically succeed at the next stress check against Violence that you make that day. (You do not get a hardened mark, however.) This preparation only lasts a day and only works if the Avatar skill check was successful. If the Demagogue had warned you that you were going to see unspeakable terrors, then you could breeze through your next check against The Unnatural.',
                example:
                    "There are a couple important limitations on the use of this ability to bypass stress checks. First off, the Demagogue has to have a pretty good idea of what's coming. It's not enough to just make vague statements about how \"You might experience some discomfort and, uh, you know, helplessness and stuff.\" The warning must be specific enough that it's clear which stress gauge is being targeted. Secondly, each person can only be shielded in one gauge at a time: if your fast-talking Demagogue buddy has prepared you to betray your values and make that Self check, he can't also prepare you for Isolation. Finally, the Demagogue can't use this skill on himself--only on others.",
            },
            {
                range: '51%-70%',
                description:
                    "At this level, a Demagogue who makes a successful Avatar roll can get a sense of what an individual wants to believe. This skill can also be used on a crowd to sense their general mood and what they're willing to accept.",
            },
            {
                range: '71%-90%',
                description:
                    "By now, the Demagogue has the power to create belief systems and slip them in the back door of mass consciousness. For instance, the Demagogue could decide that he wants people to believe that Ernest Hemingway was gay. All he has to do is spend a day meditating on the idea, then make an Avatar roll. If successful, the Demagogue doesn't even have to tell anyone: people worldwide who are thinking about Hemingway start to believe he might have been homosexual. They even think it's their own idea. Grad students write papers on it, articles are submitted to scholarly journals, spokespeople for the gay and lesbian community start mentioning him. There's no guarantee that the idea becomes mainstream, of course; the more outlandish the idea (\"Roleplaying games cause tooth decay\") the more likely it is to be dismissed out of hand. This power does put the notion in the marketplace of ideas, however.",
            },
            {
                range: '91%+',
                description:
                    'At this level, the Demagogue can tell someone something and roll his Avatar skill. If the roll is a success, the person believes it--at least for a little while. This can implant very simple ideas ("You should drop your weapon"). It can also implant very complicated ones ("The CIA controls the weather with laser satellites based on alien technology, but the aliens tricked them: the satellites also beam subliminal messages down to the population to make us lethargic and weak for an eventual invasion. Only a tinfoil hat can protect you!"). The more reasonable the suggestion, the longer it lasts. If this is used to make someone perform an action blatantly contrary to his nature ("Don\'t shoot me; you should be killing your wife instead") the target can choose to ignore the suggestion. Doing so triggers a rank-10 Self check.',
            },
        ],
    },
    {
        name: 'THE EXECUTIONER',
        attributes:
            "The Executioner is the embodiment of deliberate, premeditated violence. This archetype's realm is not the soldier's battlefield, nor the assassin's shadows. The Executioner carries out a death sentence. The convicted may try to escape or evade, but the Executioner is relentless in pursuit. While some see the Executioner as an ugly necessity for a peaceful society, its role is far more often that of a servant to the powerful and vindictive. At its worst, the Executioner does not care whether it serves justice or treachery--it only serves blindly.",
        taboos: "The Executioner kills. It does not judge. The Executioner's powers can only be harnessed in the pursuit and destruction of an individual condemned. This condemnation can be legal or illegal, just or unjust, but the Executioner cannot pronounce it. This archetype does the bidding of a higher authority. An Executioner who goes off hunting by itself is in violation of type. It is also a violation of type to show weakness, fear, remorse, or hesitation during an execution. An Executioner can dissociate himself from a judging authority without penalty--but not in the middle of a mission.",
        symbols:
            "Black garments, the headsman's axe, and concealed features (especially the eyes) are common to this archetype. The Executioner is also sexless: hiding or removing typical gender characteristics keeps one in line. The Tarot card of Death, and the Ace of Spades in a regular deck, both represent the Executioner. The vulture and the crow are associated with this archetype.",
        masks: 'Sir Gawain (Arthurian), Gaius Cassius Longinus (Christian), Nemesis, the Erinnyes, and the Furies (Greek), Kali (Hindu), Cerclequitte-Ghede (Voudun)',
        history:
            'The kings of England seem to have mastered many of these avatars, ranging from the "three good knights" who killed Thomas a Becket in Canterbury Cathedral to the knave Tyrrell who smothered the Princes in the Tower. Cromwell\'s beheading of Charles I may have been a ritual theft of the archetype from the royal family.',
        channels: [
            {
                range: '1%-50%',
                description:
                    'When a target has been named for you by someone you accept as a judge and authority, you can flip-flop any rolls you make in combat with that particular target. However, you can only have one target at a time, and you cannot change targets until your current target is dead. Furthermore, when you are given a target, you must be given a reason why he must die. You cannot be assigned a target in the middle of combat.',
            },
            {
                range: '51%-70%',
                description:
                    "At this level, you develop the death's-head stare. If you lock eyes with someone and make a successful Avatar roll, you can force him to make a stress check against Violence (in this case, the fear of death). The level of the stress check is equal to the highest die you rolled. (For example, if you rolled 27, it would be a rank-7 check. If you rolled a 31, it would be a rank-3 check.) It takes you one action to do this in combat, and making the stress check takes your victim's next action.",
            },
            {
                range: '71%-90%',
                description:
                    'When attempting to harm your designated target, you can add up to 20 points to any successful Firearms or Struggle roll. This roll is still a success, even if adding the points raises it above your normal skill level.',
            },
            {
                range: '91%+',
                description:
                    'At this level, no effect can give you a negative shift to a combat roll. Blindness, magick, the powers of other avatars--nothing deters the Executioner.',
            },
        ],
    },
    {
        name: 'THE FLYING WOMAN',
        attributes:
            'The Flying Woman is not constrained by normal rules and restrictions; instead, she dictates her own destiny. She may choose to accept the leadership of others, but it must be her free choice. She is her own highest authority, and she carves her own path in the world. While the Flying Woman is free and unfettered, she can also be dangerously overconfident. Because she trusts herself implicitly, a single miscalculation can mean disaster.',
        taboos: 'The Flying Woman does not submit to threats or concern herself with the opinions of others. Anyone who checks her actions out of fear of "what the neighbors might say" is not worthy of the powers of the Flying Woman. The Flying Woman never asks anyone to do something for her when she is capable of doing it herself. Self-reliance is central to this Archetype. No man can conduct the Flying Woman.',
        symbols:
            'Wings, airplanes, and birds are (of course) associated with the Flying Woman.',
        masks: 'Morgana Le Fay (Arthurian), Boadacea and the Morrigan (Celtic), Mulan (Chinese), Artemis, Medea, and Penthesila (Greek), White Buffalo Woman (Lakota), Diana (Roman), Erzulie-Maitresse (Voudun)',
        history:
            'Amelia Earhart is believed by some to have brought this archetype into being, possibly vanishing in the process. Others believe Rosa Parks to have been one of its more celebrated avatars.',
        channels: [
            {
                range: '1%-50%',
                description:
                    'Any failed stress check based on Self, Helplessness, or Isolation can be flip-flopped if the result is below the avatar skill. No avatar skill check is necessary.',
                example:
                    'Rita makes a stress check against Isolation and rolls a 90--a clear failure. She can flip-flop the roll to make it an 09--a success--because the 09 is lower than her Avatar: Flying Woman skill of 40%.',
            },
            {
                range: '51%-70%',
                description:
                    'At this level, the avatar can actually fly. In addition to taking any other action, the Flying Woman can move 10 feet horizontally or vertically, or can just hover in the air. A roll must be made each round in combat to start/continue flying, or about every minute in a non-combat situation. (Keep in mind that using this skill too openly can result in urban legends, vendettas from antsy adepts, or even riots.)',
            },
            {
                range: '71%-90%',
                description:
                    'The Flying Woman can overcome any attempt to restrain or imprison her. A successful Avatar: Flying Woman check unlocks doors, breaks chokes or restraining holds, and causes bonds to snap or unfasten. A roll must be made for each such hurdle to be surmounted, but this power is quite broad in its reach. For instance, if you put a Flying Woman in your back seat and started driving down the highway, one roll could unlock the door and a second could make the car stop so she could get out. This can also be used to break magickal effects--anything that influences the mind or compels action counts as an "attempt to restrain." However, it does nothing against straightforward attacks: there\'s a big difference between trying to imprison someone and trying to destroy her.',
            },
            {
                range: '91%+',
                description:
                    "At this level of power, the Flying Woman's will is so powerful it warps reality around her without needing an Avatar: Flying Woman check. Nine times per day she can flip-flop any roll she makes if the result is under her Avatar: Flying Woman skill.",
            },
        ],
    },
    {
        name: 'THE FOOL',
        attributes:
            "The Fool goes where he shouldn't, says what he ought not and gets into what is forbidden. He's a walking disaster area, an accident waiting to happen, a seething focus of chaos that seems to wreck everything around him while he wanders on, blithely ignorant of what he's doing. The fool is feckless, random--and undeniably lucky. \"Fortune favors the fool,\" even as he walks unheeding into the abyss. The abyss represents the Fool's dark side. This archetype is by nature easy to manipulate and can readily become the pawn of those more sinister and ruthless than he is. In the case of a pure fool, that's almost everyone.",
        taboos: "The Fool is never exactly the sharpest knife in the drawer. If your Mind score ever goes above 50%, you're in danger of thinking too much to be a good Fool. The Fool is also gullible. Any time a Fool avatar acts suspicious of an individual or circumstance without good reason, the link to the archetype is weakened.",
        symbols:
            "The Fool card in the tarot deck, and the Joker in a standard deck. The hobo bag-on-a-stick is one of the Fool's props, as are shoes with bells. The Fool's animal is the butterfly, and in recent years the archetype has become associated with marijuana.",
        masks: 'Sir Dinadan and Sir Parsifal (Arthurian), Monkey (Chinese), Dionysus (Greek), Nanabozho (Ojibway), Great Hare (Winnebago), Alovi (Voudun)',
        history:
            'Peter the Hermit, who started the Crusades, was probably a Fool, as was Christopher Columbus, who stumbled on the New World despite total confusion about his destination, his course, and how far everything was. Political-minded dukes, depending on their ideologies, suspect either President Reagan or President Clinton of being avatars of the Fool.',
        channels: [
            {
                range: '1%-50%',
                description:
                    "At this level you can find a common object whenever you succeed at an Avatar: Fool check, as long as there's a good possibility of it being where you're looking. This is good for finding quarters, the hairpin you need to pick a lock, the lead pipe you need to smash someone's face in... in more specific locations, you can find other things that would reasonably be there. You could find a 1/4\" socket wrench in a garage, or a picture book of Goya's artwork in a library, but not vice versa. This cannot be used for objects of great value, so no diamond rings or magick artifacts.",
            },
            {
                range: '51%-70%',
                description:
                    "Any time you take damage, you can immediately make an Avatar: Fool check to bounce the damage onto someone nearby instead. If you succeed, someone else takes the hurt, even if it's normally impossible. If you use this ability, you lose your next action (because you've stumbled and fallen out of the way of a knife thrust, or simply because you're standing around slack-jawed at the carnage). Keep in mind that you don't decide who takes the damage for you; the GM does. She may decide it randomly, or she may stick it to one of your fellow PCs. That means that using this ability a lot can make you really unpopular.",
                example:
                    "Donna the Fool and her enforcer associate Clark get into a knife fight with some punks. Clark, who's injured, decides to spend a turn dodging. His Dodge skill is an impressive 40%. Meanwhile, one of the punks shoots Donna and hits, doing 23 points of damage. Donna decides to reflect the damage, and rolls successfully to do so. The GM decides, by spinning an empty bottle on the table, that the damage goes to Clark. Clark takes 23 points of damage automatically. It doesn't get halved even though it's under his Dodge skill, and he can't roll to reduce it because it's not his damage; it's Donna's. He's just getting shafted with it.",
            },
            {
                range: '71%-90%',
                description:
                    'You gain the ability to be in the right place at the right time. This is identical to the Pornomancer formula spell Synchronicity.',
            },
            {
                range: '91%+',
                description:
                    "Whenever anyone tries to harm you, either conventionally or with magick, their skill automatically takes a -30% shift when used against you--you don't need to make a check. (If someone with Brawling 70% jumps you, he suddenly has Brawling 40% instead.) If you're willing to give up your next action (even if it's in the following round), you can forego this automatic protection and attempt to directly manipulate the forces of chaos to make it even harder on your opponent. You can choose to do this after you see their roll. If you do so, make an Avatar: Fool check. On a successful roll, your opponent's skill is reduced by ten times the number you rolled in the ones place. That is, if you rolled a 48, their skill would be reduced by 80%. On the other hand, if you rolled a 31, their skill would be reduced by 10%.",
            },
        ],
    },
    {
        name: 'THE MASTERLESS MAN',
        attributes:
            "The Masterless Man shares some characteristics with the Pilgrim and the Flying Woman, while being distinct from both. Like the Pilgrim, the Masterless Man wants a higher purpose, but unlike the Pilgrim he has not found it. Like the Flying Woman, he is autonomous and possesses a powerful will, but the Masterless Man is not free by choice. Often he is someone who has lost his purpose (either empirically or through disillusionment) and now seeks a new one. Some believe the Masterless Man archetype began in Japan as the ronin--a samurai whose master is dead, leaving behind a servant with no one to serve. In traditional fiction, the ronin wanders the countryside, battling bandits or working as a mercenary. In the U.S., a similar fictional trope is the western gunfighter. At the core, the Masterless Man is suspended between conflicting desires. He serves the forces of order (even if it's a cruel or totalitarian order) in which he has no place. He longs for the justification of a higher purpose, but is too pragmatic and suspicious to dedicate himself like the Pilgrim. He is the chaos that fights chaos, which is why the gunfighter or ronin always dies or moves on at the end of the story; his skills have protected a civilization which has no place for deadly wanderers.",
        taboos: 'The Masterless Man must never give his loyalty completely. He can be a mercenary, but only on his own terms, and never for very long. The Masterless Man does not settle down. Owning a home, land, or more property than you can pack up and move in 12 hours weakens any link to the Archetype. There are no female avatars for the Masterless Man.',
        symbols:
            'The restless wave is a symbol of the Masterless Man (ronin means "wave man"). So are dirty boots, unshaven cheeks (not quite a beard, but stubble), large handguns or swords, and any means of long-distance transport that is not enclosed (primarily horses and motorcycles).',
        masks: 'Sir Balan (Arthurian), St. Christopher and the Wandering Jew (Christian), Ogun-Feraille (Voudun)',
        history:
            'Davy Crockett was almost certainly an avatar of the Masterless Man, as were Wild Bill Hickock and, possibly, John Paul Jones.',
        channels: [
            {
                range: '1%-50%',
                description:
                    'Masterless Men are notorious for taking punishment without yielding. Once every four weeks, you may make an Avatar: Masterless Man check; if successful, you gain a number of wound points equal to your Avatar: Masterless Man skill, no matter what your normal maximum is. Once lost, these points do not return until your next use of this channel--healing only restores lost points back to your normal maximum. If you still have any magical wound points remaining when you next apply this channel, you still only achieve your normal maximum wound point total plus your Avatar: Masterless Man skill. Any lingering magical wound points are effectively lost.',
                example:
                    "Sergio has a Body stat of 50, a current woundpoint total of 38, and an Avatar: Masterless Man skill of 25. He tries this channel and gets a successful roll of 19. His maximum wound-point total jumps to 50 + 25 = 75. His current wound-point total jumps to 38 + 25 = 63. Healing does him no good--he's already over his natural maximum of 50 points. If his wound points drop to 27, he can get healing back up to 38, but no further. If four weeks roll around and he still has 63 wound points out of his 75, he can perform this channel again, but his maximum will still only go to 75 and his wound total will also stop at 75--not 63 + 25 = 88. (Keep in mind that the GM keeps track of wound points.)",
            },
            {
                range: '51%-70%',
                description:
                    "If you try to attack someone and fail with a roll that's under your Avatar: Masterless Man skill, you can immediately re-roll that attack one time. If the second attack is still a failure, you can't re-roll it again, even if it's less than your Avatar: Masterless Man skill. Furthermore, you can only re-roll one attack roll per round regardless; if you attack three different people (or one person three times) and miss every time with a roll that's under your avatar skill, you're only allowed to re-roll one of those attacks. However, using this re-roll ability does not take your combat action or cost you your next one.",
            },
            {
                range: '71%-90%',
                description:
                    "At this level, the Masterless Man is so relentless in combat that even death cannot deter him. If you've taken enough damage to kill you, roll your Avatar: Masterless Man skill at the beginning of every combat round. If you roll a success, you can continue to act with no penalty--though you still die at the end of the combat, or when you fail the check. (If you die in your sleep or from poison or some other non-confrontational situation, you're just dead--this only works for combat.)",
            },
            {
                range: '91%+',
                description:
                    "Any time someone damages you with a roll that's under your Avatar: Masterless Man skill, the damage is either the sum of the dice, or what the damage would normally be, whichever is lower. (You don't have to make a check for this channel--it's always functioning.)",
                example:
                    "If someone rolls a 39 and hits you with a chainsaw, the damage would normally be 21 points--3 + 9 (the sum of the roll) + 9 (for a big, heavy, slashing weapon). However, since the roll is under your avatar skill, it's only 12 points (3 + 9).",
            },
        ],
    },
    {
        name: 'THE MERCHANT',
        attributes:
            'The Merchant (or Salesman, in a more modern interpretation) facilitates the transfer of goods between those who have them and those who want them--while taking a little cut for himself. The Merchant can be a positive figure, when he brings together two people with complementary needs, helping both. On the other hand, the Merchant can also be a cheat or deceiver, selling worthless goods, acting as a needless middleman, or managing to rob both parties.',
        taboos: "The Merchant archetype never gets the worse of a deal. Any avatar who gets fooled or taken advantage of weakens his connection to the archetype. The Merchant never gives anything away; any purely selfless giving is contrary to type. (Note that giving someone an incentive or doing them a little favor to soften them up for a future sale is not selfless.) You can be as selfless as you want with your time and caring, but you can't give away physical goods. Damn shame about Christmas.",
        symbols:
            "The Merchant always has a satchel for his wares--from a mendicant's sack to a briefcase or sample case. A perpetual insincere grin is typical, as are broad gestures and rapid, eloquent speech. The Merchant frequently imbibes or gives out alcohol, and is known for giving away free gifts of little value.",
        masks: 'Yankee Jonathan (American), Oxun-Mare (Candomble), Mephistopheles (European), Aison (Voudun)',
        history:
            'Many esoteric economists (okay, about four esoteric economists) see the contests of the "robber barons" in 19th-century America as an occult contest to become the strongest Merchant. If they\'re right, J.P. Morgan probably won. Andrew Carnegie\'s sudden burst of charitable giving probably resulted from the magickal backlash of losing the contest.',
        channels: [
            {
                range: '1%-50%',
                description:
                    "At this level, you can convince others to see value where there's little or none. (\"C'mon man, it's a Pinto! The very name screams manly power!\") Alternately, you can convince someone to ignore value that's apparent. (\"I'll give you this huge, round nickel for that tiny little dime!\") With an ordinary, successful roll you can get a deal that's good, but conventional; you can buy a car dirt cheap, convince someone to pay full price for a display model, maybe fool someone into paying inflated prices on worthless \"collectibles.\" If you get a successful roll that's higher than your target's Mind score, you can talk them into abysmally stupid trades. (\"How much did you pay for the bullets in that gun? I'll triple it--and you can be sure I won't shoot you because I don't have a gun. It's pure profit!\") This does not compel people to obey, it just makes it seem like a good idea. Resisting such a reasonable request (or realizing it's not so reasonable) may trigger a Self or Unnatural check of some level. This ability does not work on supernatural creatures. It works just fine on human adepts, though.",
            },
            {
                range: '51%-70%',
                description:
                    "You are now empowered to make Faustian bargains: as long as trade and exchange is involved (and a successful roll) you can facilitate exchanges of immaterial commodities. Want to buy someone's soul? As long as they agree to sell it, you can do it. Is person A willing to sell five years off his life, and person B has the money to pay? If both sides agree, you can make B five years younger. (A doesn't get any older; he just dies five years sooner.) You can even negotiate a cut from both sides for yourself (say, $5000 and five months...). The key to this power is that both sides must freely agree to the bargain; the power doesn't work if you've used supernatural power (like your 1%-50% channel) or physical coercion to get them to say yes. If all the involved parties freely agree (and you make your roll) you can make the deal happen. Using this power you can buy and sell wound points, transfer skills and stats--even broker psychological factors like failed notches on the Madness Meter. You do need to find a way to express this in character, however. (\"I'll trade you my sense of life's meaninglessness for that rubber chicken!\")",
            },
            {
                range: '71%-90%',
                description:
                    "With a successful Avatar: Merchant check you can summon up a demon and make deals with it. The demon cannot harm you (unless that's part of the deal) and you can safely get rid of it if the two of you can't reach an agreement. If you offer it immaterial things in your possession (like your memories, your skills, or something you've gotten with the previous level of channel) you have the power to give them up to it. Once the deal is agreed upon, both sides are inextricably bound to obey it in all particulars.",
            },
            {
                range: '91%+',
                description:
                    "Every time someone wants to harm you with magick or with a conventional weapon, they have to pay you some money. It doesn't have to be a lot of money--a penny or a million bucks, doesn't matter. They just have to give you (or throw at you) some kind of negotiable currency. If they don't have any cash on 'em, they simply cannot shoot, kick, or stab you, no matter how much they want to. (Trade goods don't work--it has to be valid currency presently circulated by a nation's mint.) Even if they're well supplied with money, they have to take an action to toss a quarter at you; then they can shoot you on their next action. Each attack has to be paid for separately. Your assassin can't just toss a billfold with twenty bills in it at your feet and shoot you twenty times (once for each bill); those bills are considered payment for one attack. If he wants to attack you again, he has to pay again, even if it's just a nickel. A strange thing about this ability is that anyone who wants to injure you instinctively knows they must pay for the privilege.",
            },
        ],
    },
    {
        name: 'THE MESSENGER',
        attributes:
            "The Messenger carries the news. Anyone who tells you something important, something you didn't know, is weakly echoing the archetypal Messenger. Banishing ignorance and spreading knowledge, the Messenger seems to be one of the more positive Archetypes. But sometimes the Messenger is only as good as the news he brings. Is the man who tells you the love of your life used to turn tricks really your friend? The most powerful avatar of the Messenger at present is Dermott Arkane, who believes that the current version of the archetype is obsolete and needs to be updated. As Arkane sees it, the carriers of the news are beginning to eclipse the news itself. As media empires consolidate and media spin becomes more sophisticated, the givers of truth are increasingly involved with the interpretation of the facts. To Arkane, this is all well and good: He's paving his course to power by anticipating and altering the course of world events.",
        taboos: "The one thing the Messenger must never do is deny the truth when confronted. He can passively conceal, he can lie by omission, but when faced pointblank with a fact he knows is true, the Messenger cannot deny it. (To some people, this is the secret meaning behind Peter's denial of Christ, and explains why Paul was the greater evangelist.)",
        symbols:
            "The symbols of the Messenger in antiquity were the scroll, the spur, a swift horse and a traveler's cloak. These days, it's more likely to be a mobile news feed and a hat with a press card stuck in the brim.",
        masks: 'John the Baptist and St. Paul (Christian), Hermes (Greek), Eleggua (Santeria), Loko (Voudun)',
        history:
            "Many believe that Paul Revere deliberately channeled the Messenger; perhaps coincidentally, he was also a Mason. There's more uncertainty about the Greek soldier Pheidippides who ran from Marathon to Athens to announce Miltiades' victory over the Persians, but he was probably an Avatar.",
        channels: [
            {
                range: '1%-50%',
                description:
                    "When the Messenger tells the truth, it is hard to ignore or deny. When an Avatar of the Messenger makes a true statement about something that's important to the listeners, the GM can call for an Avatar roll. If successful, the hearer must either consciously acknowledge that the Messenger is telling the truth, or make a rank 6 Helplessness or Self challenge. (The character's controller chooses between acknowledgement or stress check: the GM decides which type of check is most appropriate). Note that the Messenger's statement must be objectively true, and the Messenger must believe it firmly. If the Messenger attempts to use this channel to communicate something that he believes is true, but which is false, the channel fails.",
            },
            {
                range: '51%-70%',
                description:
                    "If the Messenger is delivering information to someone who is intimately connected to it, a successful roll can remove physical barriers between the Messenger and his audience. In this case, a \"physical barrier\" is a passive, inanimate problem. For instance, if the Messenger has been gagged, the gag falls out. If the Messenger's car breaks down, he can force it to work until he gets to the location. Locks open, drawbridges drop and bonds come loose. Note that this channel does not work on active opposition: if someone is shooting at the Messenger with a scattergun, this won't do a lick of good. It also doesn't affect really big barriers: a Messenger can't use this to walk through walls or part a river to get to the other side. Weird, but true: there's an important difference between something that's holding you back, and something that's just in your way.",
            },
            {
                range: '71%-90%',
                description:
                    "With a successful roll, the Messenger can learn an important fact about a person, place or thing. This is a powerful and versatile ability, but there are three important limitations. First, it can't be used for something trivial (GM decides). Second, the answer has to be either something vague and general, or a concrete fact that can be stated in three words or less. Finally, the Messenger has to be at the place, or in the presence of the person or thing. To use this channel, the Messenger can use any of a variety of divination techniques--reading tea leaves, the I Ching, automatic writing or anything else that can choke out a few words or concepts.",
            },
            {
                range: '91%+',
                description:
                    "At this level, the Messenger can get to any important event, as long as he knows it's occurring. He does not have to know where, or even what it is, but he can simply appear in the area, much like an Avatar of the Pilgrim. The limitation on this channel is that the Messenger can only go where an event is occurring--not where it's going to happen or has happened. There is also a gray area about what constitutes an \"important\" event. A presidential assassination, an act of war, or the generation of a major charge all qualify, but for other events it's up to the GM to decide. (GMs should be lenient, of course: if it's important to a hundred people or more, this should work.)",
            },
        ],
    },
    {
        name: 'THE MOTHER',
        attributes:
            'This is one of the oldest and strongest of the archetypes. It embodies nurturing, comfort, protection and a powerful sense of a benevolent higher power. Mother stands for comfort, safety and love. The negative aspect of this Archetype involves control and a retardation of autonomy: someone who is always worried about what mommy thinks can never grow into a fully independent human being. Some mothers create a sense of dependence and need in order to keep their children close; such children may have trouble "breaking the apron strings." This dependence--the submission of a child to a controlling mother who brooks no disobedience--shows the dark side of the archetype. The "devouring mother" who enslaves even as she embraces is the twisted reflection of the archetype\'s nurturing power.',
        taboos: 'It is completely contrary to type for a mother to harm a child or stand idly by while a child is harmed, or to do nothing while a child is suffering. (Of course, everyone is somebody\'s child; for the purpose of this taboo, it means a person under sixteen years of age.) Note that "harm" may have a different meaning to one who takes the devouring mother route; while she\'s unlikely to wound her child, she might actually kill it rather than let it get "corrupted" by outside forces.',
        symbols:
            'The Mother has countless symbols, including (but hardly limited to) the Moon, the blue robe, the spiral, fountains and wells, the basket or cup, the dove, the Queen of Hearts in a standard poker deck and the Tarot cards the Empress, the Moon, and the Queen of Cups.',
        masks: 'The Lady of the Lake (Arthurian), Yemanja (Candomble), Danu (Celtic), The Virgin Mary (Christian), Isis (Egyptian), Demeter (Greek), Ishtar (Mesopotamian), Kwan Yin (Pan-Asian), Cybele the Magna Mater (Roman), Yemaya (Santeria), The Goddess (Wiccan), Ayizan-Freda (Voudun)',
        history:
            'Some people swear Eva Peron was an avatar of the Mother; others vehemently disagree.',
        channels: [
            {
                range: '1%-50%',
                description:
                    "At this level you are maternal and comforting. If you're present when someone snaps after failing a Stress Check, you can try to talk them down. To do this, simply say comforting things, put your arms around them, wipe their tears and tell them everything's going to be all right. Then make an Avatar: Mother roll. If you succeed, this works just like psychological first aid. This ability can even be used to heal physical damage. A successful Avatar: Mother roll will heal someone of five points of damage. This can only be done once per week on each damaged individual, however. There's a limit to the use of these powers, however: you can only use them on someone who sees you as a mother figure. Your own children are susceptible, of course. Other than them, it has to be someone at least ten years younger than you and someone who sees you as a comforting, superior figure.",
            },
            {
                range: '51%-70%',
                description:
                    "Ever hear the old chestnut about \"don't get between a mother bear and her cub\"? At this level, you're mama bear. If someone threatens your child, or someone with whom you have an established maternal relationship (that is, someone for whom you could use the first rank power), you gain a number of combat advantages when fighting that menace, until the threat to your children is removed. These advantages are: \n* Any initiative roll that's lower than your Avatar: Mother skill is a success. If Avatar: Mother is your obsession skill, you can flip-flop initiative rolls.\n* You can use your Avatar: Mother skill instead of Struggle when fighting.\n* Any hand-to-hand attack you make does +5 damage, in addition to weapon damage bonuses (if any).",
            },
            {
                range: '71%-90%',
                description:
                    'Anyone who tries to harm you, either physically, magickally, or psychologically, has to make a rank-10 Self check to do so. Making this check takes a combat action. You can also use your Avatar: Mother skill in the place of Charm. However, in order to use either of these abilities you have to be physically pregnant.',
            },
            {
                range: '91%+',
                description:
                    'At this level, the Mother cannot be killed while in the presence of an endangered child. When she reaches zero wound points, she can continue to act without penalty until (1) the threat is removed, (2) the child is killed, or (3) she leaves the presence of the endangered child. At that time, she dies.',
            },
        ],
    },
    {
        name: 'THE MVP (MOST VALUABLE PLAYER)',
        attributes:
            "For every person in the world who knows anything at all about the occult underground, there are a thousand who can tell you who won the silver medal for Women's Figure Skating at the 1994 Olympics. Far, far more people care about Vince Lombardi's life story than care about the history of John Dee. Sports are important in a way and to a degree that magick--even powerful magick--just cannot approach. In 1998, the combined income of every adept in the world was not equal to the revenue earned by, and off the image, likeness, and name of Michael Jordan. In the twenty-first century, religious fervor is in decline in the west, and people no longer have blind faith in the divine right of kings to link them together in a society. But we still have our athletes. We still have those whose strength, or speed, or nearly unbearable grace, seems to make them almost divine. In return for our admiration, they fuse us together and make us a community. As the puck races towards the net, every fan in Toronto wants the same thing at the same moment. As the ball sails towards the batter, two societies hold their breath, anxious for the outcome of their battle-by-proxy. The fate of a city is intertwined with the fate of its teams. (Perhaps it's no accident that after years of plummeting crime rates, New York City was rewarded with the 2000 \"subway series\"--and that the Yankees lost to the upstart Diamondbacks in 2001.) The MVP has little presence or awareness in the avatar underground. Given the access sporting prowess provides to a world of money, fame and temptation, few MVPs are interested in esoteric paths of power. Most are unaware of their mystic connection to their polis and fans. But superstition is common in all sports, and many of them might be receptive to someone willing to put them on a higher path. It goes without saying that MVP avatars must excel at their chosen sport. Beyond that, they must also serve as a role model to their city. Good conduct, good manners, good sportsmanship and model civic service must be demonstrated to remain attuned to the archetype. (This doesn't mean the player has to be a good person. He can be a crack-smoking, wife-beating son of a bitch without imperiling his avatar status--unless he gets caught.)",
        taboos: 'The MVP must never be a showboat. Disrespecting a team-mate or slacking off on team practice is bad news. Furthermore, the MVP must never be publicly proven to have cheated, broken the law, or otherwise disgraced his status as civic hero.',
        symbols:
            'Sporting equipment, medals, trophies, and most of all the uniform.',
        masks: 'Lancelot (Arthurian), Lugh Lamfada (Celtic), Atalanta, Meleager, Castor and Pollux (Greek)',
        history:
            "Given his performance in his last game for the Bulls, Michael Jordan was almost certainly a high-level avatar. (Notice how he was never the same after he left Chicago?) Andro or no, Mark MacGuire probably had a touch of it. And Jesse Owens racing in front of Hitler probably channeled it at one of history's important junctures.",
        channels: [
            {
                range: '1%-50%',
                description:
                    'The MVP takes strength from the fans. For every thousand people watching live and rooting for him, the avatar gains 1% to his skill rating in his sport. This skill cannot be boosted past his Avatar: MVP skill or past his Body stat.',
            },
            {
                range: '51%-70%',
                description:
                    "The MVP comes through in the clinch. When he's outnumbered in any kind of contest, his relevant skill goes up by 5% for each extra opponent. When he's behind in a competition, the skill goes up by 2% for every point he's down. This increase can go higher than the related stat.",
                example:
                    "Three Yakuza gangsters jump a MVP sumo wrestler. His Sumo (Struggle) skill is 70%, as is his Body score. Because there are two extra opponents, his Sumo skill goes up to 80%. If a friend of his jumps in to help him, so that he's only outnumbered by one gangster, his skill drops down to 75%.",
            },
            {
                range: '71%-90%',
                description:
                    "At this level, the MVP really starts giving back to the community. Every time the team wins, the GM should make some small improvement to the quality of life in the MVP's home town.",
            },
            {
                range: '91%+',
                description:
                    'His status as an idol complete, the MVP can now directly improve the lives of his fans. Specifically, by giving advice and encouragement to an adult fan, or simply by signing an autograph for a child fan, the MVP can erase failed and hardened notches off the Madness Meter. The only gauges resistant to this channel are those with 10 hard notches. (For example, if a character had 10 hard notches in Helplessness and 7 in Isolation, an MVP could remove a notch from Isolation, but not from Helplessness.) The MVP can do this to any given individual only once a week.',
            },
        ],
    },
    {
        name: 'THE MYSTIC HERMAPHRODITE',
        attributes:
            'This archetype is one of the most difficult to embody because it\'s possibly the most difficult to describe. It is large, it contains multitudes, it contradicts itself--by definition. It represents the unity of opposites, the synergy of contrary combination, the power that comes from tension and conflict within a unified whole. In some ways, the Mystic Hermaphrodite is the walking embodiment of magick. After all, every school is based on a paradox, because resolving a contradictory belief allows an adept to resolve the contradiction between "possible" and "impossible" or "cause" and "effect." But where the adept merely holds or follows a contradiction, the Hermaphrodite is a contradiction. The Hermaphrodite is woman and man both, but it represents other unities as well. The doctor who cuts you open or poisons you with radiation to heal you is taking a tiny step along this path. The jealous lover whose hateful accusations are an expression of twisted affection suffers the burden of contradiction. The masochist who loves her suffering, the general who conquers in the name of peace and the mercy killer could all be facets of the singular paradox. The difference is that these people are often fooling themselves--figuring out rationales to excuse them so they can pursue the "greater good." The Mystic Hermaphrodite isn\'t just engaging in pretzel logic and elaborate self-justification: he/she resolves those conflicts within the context of a larger consciousness.',
        taboos: "A lack of conflict conflicts with Mystic Hermaphrodite-ism. Dedication to any unambiguous cause--other than the cause of the Avatar path--can weaken the connection. For example, a Hermaphrodite who dedicates himself/herself to pacifism is in violation as much as one who follows an inflexible code of violent revenge. Your mind must be at war as much as your body is: absolute loyalty is as anathema as absolute treachery. Note that this doesn't preclude believing in a philosophy. But once you start to act on those beliefs, you could be in trouble. It is possible for Mystic Hermaphrodites to also be adepts, but their obsessive worldview must be one of turmoil and mystery rather than crystal clarity.",
        symbols:
            'White garments and prisms (since white is really the unity of all colors), the yin-yang symbol, the serpent devouring its own tail, the cross, the lotus and the dot within a circle are all emblems of the Mystic Hermaphrodite, as are bearded women or actual, biological hermaphrodites. The most potent symbols of the Mystic Hermaphrodite are sexual symbols--transvestitism, bisexuality and contravening traditional gender roles.',
        masks: 'Rebis (Alchemical), Ometecuhtli (ancient Mexico), Mawu-Lisa (Fon), Hermaphrodite and Tiresias (Greece), Olocun (Santeria)',
        history:
            'If the notorious "Pope Joan" actually existed as anything but an urban legend, she was almost certainly an avatar of the Mystic Hermaphrodite. The Enlightenment transvestite spy Chevalier d\'Eon is a sure thing. Christine Jorgensen certainly was, along with Brandon Teena and Billy Tipton. You can make a case for RuPaul and the Lady Chablis as well.',
        channels: [
            {
                range: '1%-50%',
                description:
                    "On a successful roll, you can get a sense of an individual's gender identity. This goes beyond inclination (homo, hetero or bi) and general sex drive: it also touches on gender roles, allowing one to discern (for example) if someone is aggressive and macho or tender and nurturing. Note that people are complex and changeable: this channel is just as likely to detect how someone wants to appear at the moment as how they generally behave. There's no way to predict.",
            },
            {
                range: '51%-70%',
                description:
                    'You can sense it when people gain mystic charges in your area. The radius of this ability is a number of miles equal to the number in the tens place of your skill. (So, if you have a 70% skill, it has a radius of about seven miles.) Whenever someone in that area gains a charge, your GM can ask you to roll against your skill. A successful roll lets you know what type of charge was generated (minor, significant, major) and a very vague sense of the direction. A matched success could give you a sense of the charge\'s "magickal flavor"--was it the rough savor of a Dipsomancer sucking the worm out of a tequila bottle, or the relentless grinding of a Mechanomancer tinkering with her latest creation?',
            },
            {
                range: '71%-90%',
                description:
                    "Once per day, with a successful Avatar: Hermaphrodite roll, you can change your biological gender. (No, you can't do this to other people.) Be warned: if you roll the dread 00, you get trapped as a literal hermaphrodite--both sets of gear, breasts, facial hair and a set of truly berserk hormones. Someone who becomes a biological hermaphrodite in this fashion is stuck in that strange neither/both sexual gray zone until corrected with magick or surgery: the effects of this channel cannot rescue him/her from the results of the botch. (There is one exception: if the person was born a biological hermaphrodite, the condition is familiar enough to be repaired.) Changing your biological gender is a rank 4 Self challenge. (If it happens to someone who isn't pursuing the Mystic Hermaphrodite role, it's a rank 7 challenge, but any avatar of the Hermaphrodite is a bit more prepared.)",
            },
            {
                range: '91%+',
                description:
                    "Once per day, you can gain a charge from changing genders. If your gender change is only symbolic (such as cross dressing or switching gender roles) you get only one minor charge. If you literally, biologically change from female to male or vice-versa, you gain a significant charge. If you're also a student of a school of magick, you can use these charges normally. If you aren't, you can discharge them to create a random unnatural phenomenon. Minor charges produce minor phenomena, significant charges produce significant phenomena, but you have no control over which phenomenon occurs, or how. In the great pool hall of magick, this is like taking slop shots.",
            },
        ],
    },
    {
        name: 'THE PILGRIM',
        attributes:
            "The Pilgrim (also called the Seeker) is someone focused on a higher goal. The Pilgrim doesn't wander aimlessly like the Fool or the Masterless Man, nor is the Pilgrim's attention focused inward, like the Flying Woman. Rather, the Pilgrim has subsumed his own will to an external goal, and proceeds relentlessly towards that goal. The Pilgrim is the penitent on a journey, the silent figure on a powerful quest. He has shed the excesses of everyday life and pared down his world to just him and the road and the goal that waits at the end of it. The goal is important. For while the Pilgrim tends towards quiet and introspection as he travels, his eventual destination is of great importance. He may be seeking a powerful artifact, such as the Grail of Arthurian legend. He might be in search of a legendary land, like El Dorado. And he could be looking for an important person now lost to history, like Amelia Earhart. Whatever his goal is, it is not insignificant or merely symbolic. As he travels, the Pilgrim has a tendency to get involved in the affairs of those he meets. His reluctance to do so is genuine, but he also understands that the road takes you where you need to be. He may pause to intervene in a situation, to right a wrong or even wrong a right. But it is only a pause, and he must be on his way before the dust settles. He leaves behind him the thanks or hatred of those he encounters, useless baggage on his long and lonely road.",
        taboos: "The Pilgrim doesn't meander or dawdle--anything that doesn't take you towards your goal is a distraction. If you spend a game session without really trying to get closer to your goal (whatever it is), your GM can penalize you. Neither does the Pilgrim change direction. If you ever give up your goal, the GM has good reason to dock your skill--so pick your goal with care.",
        symbols:
            'The Pilgrim is represented by the open road and by vehicles of all sorts. The staff, bowl, and broad-brimmed hat of the traditional mendicant traveler are also totems of the Pilgrim. Animals associated with the Pilgrim are salmon (who return to the headwaters to spawn) and swallows (who also make yearly voyages to a single destination).',
        masks: 'Sir Galahad (Arthurian), The Three Kings (Christian), Tang Seng and Tripitika (Chinese), Perseus (Greek), Moses (Judeo-Christian), Ibn Battuta (Muslim), Legba-Gran-Chemin (Voudun)',
        history:
            "Neil Armstrong, the first man on the moon, may have been conducting the Pilgrim (shame he wasn't a Cliomancer instead). Meriwether Lewis almost definitely was, as were Xenophon and, less happily, Robert Falcon Scott.",
        channels: [
            {
                range: '1%-50%',
                description:
                    "Name a goal, and a skill you have that's going to help you attain that goal, then make an Avatar: Pilgrim check. If you succeed at the roll, you can flip-flop all rolls you make with that skill while in direct pursuit of your goal (just like your obsession skill). Once you attain that goal you can repeat this process with a different goal, but you can only use this effect on one skill per goal. Similarly, you can only have one goal at a time. If you fail the initial check, you can try it with another skill, but you can't re-try the same skill until you get a new goal. If you ever give up on that goal, your Avatar: Pilgrim skill no longer works on the skill you chose--ever. Furthermore, you can't pick a new goal and skill until you've completed or abandoned your old goal. Abandoned goals cannot be re-attempted.",
                example:
                    "Rodney decides his goal is going to be \"put that chaos mage down like a mad dog in the street,\" and that the skill he's going to need to accomplish this is Shoot From the Hip. He makes a successful Avatar: Pilgrim roll and can now flip-flop his gunshot rolls when he's shooting at the Entropomancer or his minions. Later on, however, the adept explains his goals and gets Rodney to join the team. Now he's abandoned his goal. He decides his new goal is going to be \"put Saddam Hussein down like a mad dog in the street.\" He can't use Shoot From the Hip as his Pilgrim skill anymore because he had that attached to a previous goal--a goal he abandoned. He decides to be able to flip-flop his Conceal skill instead. This time, however, he fails his roll and can't assign Conceal as his Pilgrim skill. He tries it with Struggle and finally succeeds. If he manages to whack Saddam Hussein, he can pick a new goal and try to make Conceal his Pilgrim skill again, but he will never be able to assign it to Shoot From the Hip, because that skill has been spoiled by his failure to kill the Entropomancer.",
            },
            {
                range: '51%-70%',
                description:
                    "With a successful Avatar: Pilgrim check, you can travel about the width of Australia or the U.S. in miles in a single day. If you're driving, you just sort of happen to reach your destination. If you have to cross an ocean, you might get on a barge in New York harbor in the morning and get off the Dover Ferry sixteen hours later. No one would have seen you change ships, and you wouldn't really have much recollection of going the distance--but you'd be there. You can only attempt this channel once every twenty-four hours. You can't bring anyone else with you.",
            },
            {
                range: '71%-90%',
                description:
                    'At this level, you can recruit fellow pilgrims for a brief while. All you have to do is lock eyes with someone and explain, clearly and concisely, what your goal is and why it\'s important. Once you\'ve explained the goal, make an Avatar: Pilgrim check. If you succeed and also roll more than your target\'s Soul or Mind stat (whichever is higher), the target passes into a highly suggestible state and is inclined to obey one simple command from you. You can\'t make someone do something morally abhorrent to them ("Now go kill your children for me, okay?") or that grossly violates their sense of social convention ("Get naked and run around"), but minor errands and such are fine. Anyone who actively resists your suggestion has to make a Self check equal to the tens place of your Avatar skill. (That is, if you\'ve got Avatar: Pilgrim 72%, they take a rank 7 check for resisting you.) Afterwards, the experience seems kind of dreamlike to them ("Everything he said made so much sense...").',
            },
            {
                range: '91%+',
                description:
                    "At this level, all doors, roads, portals, and windows are as one to the Pilgrim. With a successful Avatar: Pilgrim check, you can step into your closet door in Washington, D.C., and step out through the front doors of the Kremlin. You can take five steps on a mud road in Beijing and take your next five steps on a highway in North Dakota. No one ever sees you appear or disappear; you emerge into a sort of perceptual blind spot that makes your action seem perfectly ordinary. You may do this--and attempt this--as often as you like. You can bring people with you at this level, as long as you make a successful check for each person you bring. You also cannot travel to a place unless you have a clear mental picture of it. A photo you've memorized or were looking at when you make the check would work. A picture you'd seen once--or somewhere you'd only heard described--wouldn't work. A final twist on this ability is that you can use it to trap a person by re-routing all doors they pass through to (for example) your closet. The person walks through his front door and winds up in your closet. He opens the closet door and steps out, only to find himself stepping back into the closet. You have to be looking at the target to put this curse on him, and it usually lasts for about one or two hours. (Note that it's possible to break out of such a prison if the target can tear down a wall or create some other form of new exit.) This curse is considered a magickal attack, so protections against magickal assault can stymie it. Finally, if you try this on an adept, you have to roll under your skill and higher than his skill at magick.",
            },
        ],
    },
    {
        name: 'THE SAVAGE',
        attributes:
            "The image of the Savage can be found in most early societies. Edgar Rice Burroughs gave the archetype a name (Tarzan), and Robert Bly hunted for him under the veneer of civilized manhood. He lurks in the Himalayas as the Yeti, he stalks through British Columbia as Bigfoot, and he comes to us in every ancient myth and urban legend about children raised by wolves. The Savage has cast away the shackles of politeness or social expectation--or maybe they were never there to start with. Having turned away from the society of mankind, the Savage is welcomed by nature. The birds and beasts are the Savage's kin, and the untamed places of the earth are what the Savage calls home. The dark side of the Savage is obvious. Someone who has cast aside the anxieties and polite fictions of society can easily cast aside morals and ethics as well. The Savage is as likely to be vicious and predatory as noble and unspoiled.",
        taboos: "The Savage is unsophisticated about deceit and social manipulation. Any Savage who successfully uses a skill that manipulates language or emotions in a devious fashion is violating the archetype. (Making a straightforward, passionate speech doesn't count; making the same speech when you don't believe it and are just telling the crowd what they want to hear is dishonest, and therefore not Savage.) The Savage is equally uncomfortable with the works of man. Any skill that involves using, building, or repairing machines (including Drive) that goes above 30% counts as a transgression of Savagery.",
        symbols:
            'Hair, and plenty of it, is essential to the Savage. The hair (or mane) must be uncut and unkempt. Nakedness is common, but when clothes must be worn they should have fur. Even when clothed, the Savage is usually barefoot with many animals, but especially the bear, the ape, and the wolf.',
        masks: 'Enkidu (Akkadian), Oxossi (Candomble), Cernunnos (Celtic), Segbo Profiel or Marassa-Bois (Voudun)',
        history:
            'Many of the biblical "prophets in the wilderness" such as Elijah or Jeremiah seem to have been channeling the Savage; theologians and occultists naturally differ on the question.',
        channels: [
            {
                range: '1%-50%',
                description:
                    'The Savage is exceptionally swift and physically powerful. Whenever you make a successful roll in a Body- or Speed-based skill, and that roll is under your Avatar: Savage skill, you may add up to 10 points to it. The roll is still a success, even if adding points makes the roll higher than your usual skill rating. The exception to this rule is when the skill used requires the use of a machine; you can get away with using this with Knife Fighting, but not Driving or Firearms.',
                example:
                    "An avatar of the Savage named Carla Horse-runner has the skill Fight Like An Ape at 55%. While escaping from a militia compound, she throws a punch at one of the guards and rolls a 49. Normally that would do 13 points of damage (4 + 9). However, the roll is under her Avatar skill of 55%. She decides to raise the roll to 59 to do an extra point of damage (5 + 9) even though it would normally be over her skill. Later, when the militia tries to recapture her, Carla kicks one of the guards and rolls a mere 12 for 3 wimpy points of damage. Because it's under her Avatar skill, however, she can raise the roll to a 19 and do 10 points.",
            },
            {
                range: '51%-70%',
                description:
                    'You can now use your Avatar: Savage skill in the place of any of the following skills: Climb (including Swing From a Vine), Run, Swim, Stealth, Tracking, or Survival. If your Avatar skill is your obsession, you can flip-flop these rolls. If the skill being replaced is your obsession, you can also flip-flop them.',
            },
            {
                range: '71%-90%',
                description:
                    'You are so in tune with nature that you can speak with animals. (Insects not included.) With a successful roll, you can ask any animal to do what you wish. You can only command one animal at a time. You can also ask them for information, but keep in mind that animals aren\'t terribly bright; their answers aren\'t verbal as much as images and sense impressions. (As a rule of thumb for using this channel, assume it can be used to get any animal to behave like a fairly well trained dog. "Sit," "Drop this message in that window," and "Kill that man with the red hair" are all fine. "Go start my car," or "Run into that burning building and stay there," are probably out of the question.)',
            },
            {
                range: '91%+',
                description:
                    'Any spell or firearm damage done to you from a roll lower than your Avatar: Savage skill is reduced by 20 points due to your toughness and vitality. This does not affect damage from animals, unnatural creatures, or hand-to-hand attacks.',
            },
        ],
    },
    {
        name: 'THE TRUE KING',
        attributes:
            'The True King represents the unity of the ruler, the people, and the land. Since ancient times, kings and their realms have had a symbolic link--the royal "we" is a remnant of that belief, referring to the ruler and the realm. The Archetype of the True King makes that symbolic link actual. As the King\'s fortunes go, so goes the fortune of his Realm, and vice-versa. The True King is a caretaker, protector, counselor, and leader of his Realm. In today\'s world, the King may be more of a spiritual and secret ruler rather than a political and open one. As a servant of Order, the True King could guide his people into a utopian paradise, supported by the unity of vision only he can bring. As a servant of Entropy, he could topple nations, aided by the power of a Realm blindly loyal and richly rewarded for its efforts. Although the archetype is referred to as the King, avatars can be of either sex.',
        taboos: 'Avatars of the True King must have a Realm they protect and for which they take responsibility. A Realm can be an area of Land, a group or classification of Followers, or a combination of both. Thus you can have the King of 7th Street, the King of the Cops, or the King of the Road (Bikers and Highways). This Realm of Land and/or Followers can be of any size, although practical considerations must play some part in the decision--no fledgling avatar could possibly protect a Realm the size of Los Angeles or as numerous as the attendees of a Rolling Stones concert. The King may never act against his Realm, cannot deny one of his Followers aid if they request it, and cannot stand idly by while his Realm is being harmed. He may send his Followers into danger, but not on a suicide mission unless the situation is dire. Protecting the Realm means doing whatever it takes to shield his Land and Followers from outside assault, whether from a gangland boss, the destruction of natural disasters, or even the crushing weight of simple poverty. He is also responsible for those people passing through his Realm, as well as those to whom he grants sanctuary. If the avatar ever loses all of his Land or Followers, his skill in Avatar: The True King drops to zero.',
        symbols:
            'The symbols of the True King are the sword, the crown, and the scepter.',
        masks: 'Haile Selassie (African/Rastafarian), Etana (Akkadian), Arthur (Arthurian), Tammuz (Babylonian), Nuada of the Silver Hand (Celtic), Zeus (Greek), Jimmu-tenno (Japanese), Solomon (Judeo-Christian), Haroun al Raschid (Muslim), Odin (Norse), Obatala (Santeria), Gilgamesh (Sumerian)',
        history:
            "The quintessential True King is Arthur. Although previous sacred kings surely existed, Arthur has become the nigh-unshakeable incarnation of this archetype, and all would-be Western royal Avatars from Queen Elizabeth I to Aaron Burr to Bugsy Siegel have followed his path, even through madness (like San Francisco's Emperor Norton) or into implacable doom (as various adepts have hinted that JFK foresaw).",
        realmComponents: {
            land: "Land: A King's Land can be as large as the radius of his Avatar skill in miles. A King with a skill of 43 could therefore have a Land with a radius of 43 miles. This is a maximum, however; in practice, the Land can only be as large as the King has the will and the influence to govern. Kings generally start with a small area and increase it over time as they move along the avatar path and gain Followers. If there are other Kings in the area, the King may challenge or treaty with another King to set borders. If he defeats a ruling King avatar in combat, he may claim part or all of the defeated King's Land, depending upon how much the GM believes the victorious King can hold. Claiming Land involves a triple sacrifice of the King's blood, sweat, and tears--three drops of each in a significant place is sufficient to mark the locale as part of the King's Realm. (Lands used to be much larger. But the federation of smaller states exemplified by the rise of America overwhelmed the old-world notions of consolidated kingship; then when Chicago ward boss \"Diamond\" Joe Esposito--popularly known as the King of Little Italy--became the True King in 1928, his belief that all politics is local sharply reduced the size of the True King's Land. Or that's what followers of Chicago's current True King say, anyhow.)",
            followers:
                "Followers: A King may have a number of Followers equal to his Avatar skill. To gain a Follower, the recruit must explicitly and knowingly offer their fealty and the King may choose whether or not to accept it. In the event of a battle between Kings, the defeated King's Followers still have a free-will choice to either offer their fealty, to remain loyal to their King, or to simply abandon their ties. The ceremonial nature of this offer should be appropriate to the nature of the Realm. People who live within the territory of a True King's Realm may be more predisposed to become Followers, but are not required to. The aura of a King's Follower shows indications of this bond.",
        },
        channels: [
            {
                range: '1%-50%',
                description:
                    "The avatar is linked to his Realm. If his Realm comes under attack, or one of his Followers calls for aid within the confines of the Land of his Realm, the King can sense it with an Avatar: The True King check called for by the GM. An active use of this channel allows the King to call specific Followers within his Realm to him. The King's voice echoes out of the shadows or calls softly from nearby radios or televisions, letting the Follower know that his presence is desired.",
            },
            {
                range: '51%-70%',
                description:
                    "The Realm itself strengthens the True King. While within the Land's borders or within line-of-sight of a number of Followers equal to the tens place of his Avatar: The True King skill, he gains a +10% shift on all actions.",
            },
            {
                range: '71%-90%',
                description:
                    'The mystical link of King and Realm allows the transfer of Wound Points between King and Land and between King and Followers. For purposes of this channel, the Land of the Realm has exactly the same Wound Points as the King. The King may draw upon these Wound Points at his whim, using them to heal himself or others at the cost of the Land. The King may also drain himself to repair damages to or increase the fertility of the Land. The King may only drain the Land if he is standing within its borders. If the King keeps weakening his Land and not putting points back into it, he violates Taboo. Dealing with the Followers of the Realm, the King may only draw Wound Points from them with their consent. (How he gets that consent, whether by simply asking for aid or by placing the Follower under a compulsion like torture, is entirely up to the individual King avatar.) He may transfer Wound Points from himself to them as he chooses. He must be in physical contact with a Follower to drain or heal, but need not be within the borders of his Land to do so. Finally, the King may transfer Wound Points directly from Follower to Land or from Land to Follower, acting as the relay point between. At this level, the domain of the True King reflects his own state. If the King is wounded, spontaneous flaws or damage appears across his Realm. A gunshot could manifest as a gas explosion, the flu as Dutch Elm Blight, an orgasm as a spontaneous blossoming of flowers.',
            },
            {
                range: '91%+',
                description:
                    'As the King protects his Realm, his Realm protects him. With a successful Avatar: The True King check the King can cause the Land to initiate unarmed combat at the avatar\'s own Struggle (or equivalent) skill level. Damage is done as for normal hand-to-hand damage, plus modifiers for "weapon type."',
                example:
                    "A gang is terrorizing the King's Realm. He makes a successful Avatar: The True King roll and then rolls his Struggle skill. He succeeds and a piece of masonry falls off a building onto the gang's leader, doing hand-to-hand damage as if it were the King himself at +6 for being big and heavy. Used with the King's Followers, a successful roll grants all who can see the King a shift to any single skill equal to the sum of the Avatar: The True King die roll. Neither King nor Followers need be within the confines of the Land to gain this benefit. The King must choose the skill to be so enhanced, and if a Follower doesn't have that skill or a direct equivalent, there is no effect for that Follower. The shift lasts for fifteen minutes.",
            },
        ],
    },
    {
        name: 'THE WARRIOR',
        attributes:
            'People have a natural inclination to hate and fear outsiders. Maybe it\'s genetic--an atavism from apes who excluded mangy cousins for fear their illness might pollute the pack. Or maybe it\'s psychological, a necessary downside to affection for society and family. Or maybe we\'re sinners all, living in a fallen world. In any event, the Warrior is someone who exists to eradicate some problem, policy or people he deems dangerous to society. He is a spirit of uncompromising extermination. While he might die for the cause, he\'s far more interested in killing for it. As warfare became more complex and sophisticated, other archetypes muscled in on the Warrior\'s territory--but really, the pie of human butchery had enough slices for the Unknown Soldier and the Bloodless General too. The Warrior is distinguished from more recent military types by his ideological purity--though of course, the ideological killer is as fresh and modern as yesterday\'s headlines. The dark side of the Warrior archetype is easy to see--look at a photo of the grinning triggermen of the Third Reich, standing over a kneeling rabbi. Or look at those old postcards of Ku Klux Klan lynching picnics. Or maybe a photo of "Ground Zero" in New York City. But at the same time, in an age notable for cynicism and compromise, the Warrior is one figure who draws a line in the sand and says "No further." There were a few medical Warriors when smallpox was still an accident and not a weapon. Their philosophical descendents battle AIDS today. The "War on Poverty" didn\'t attract as many avatars as the "War on Drugs," but they were there. They\'re involved in the "War on Terrorism," too--for better or for worse.',
        taboos: "Each Warrior avatar must choose something he's against. It can be a people or a gender--or, more attractively, a social ill or malignant philosophy. Compromise with the enemy is the Warrior's taboo. Take, for example, a DEA agent who is a Warrior against drugs. If his own son is found with a single marijuana seed in his car, even if there's a plausible explanation, the Warrior agent must still insist that the car be seized and the boy charged with possession. Zero tolerance means zero tolerance. Similarly, an avatar who declared war on illiteracy would break taboo if she gave up trying to teach an adult who couldn't read--even if said adult had no interest in learning and was actively, abusively resisting.",
        symbols:
            'The helmet, the bloodstain and fire. In a regular deck, his card is the King of Clubs, and his animal is the eagle.',
        masks: 'Huitzilopochtli (Aztec), Marduk (Babylonian), Cuchullain (Celtic), Ares (Greek), Hachiman (Japanese), Tu (Maori), Chingiz Khan (Mongolian), Chango (Nigerian/Voudoun), Thor (Norse), Mithras (Persian), Perun (Slavic)',
        history:
            "John Brown at Harper's Ferry, Alexander the Great against the Persians, and any number of Bosnian Serbs.",
        channels: [
            {
                range: '1%-50%',
                description:
                    'The Warrior does not need to make stress checks while directly pursuing his goal. An Al Qaeda "warrior against the west" makes no Violence checks while fighting against (or murdering) westerners. Similarly, a crusading "warrior against poverty" can bypass the sort of Helplessness check that less committed do-gooders must face. This does not mean that the Warrior automatically gets a hard notch. Their meter doesn\'t change at all.',
            },
            {
                range: '51%-70%',
                description:
                    "The Warrior's passion and ferocity inspire those around him. Anyone who fights for the Warrior's cause at his side gains a +10% skill bonus to a relevant skill. Note that the Warrior himself does not get this bonus, but that two Warriors together could improve each other. No matter how many Warriors are fighting in a group, the bonus from this channel never goes above 10%.",
            },
            {
                range: '71%-90%',
                description:
                    'The avatar may now substitute his or her Avatar: Warrior skill for one other skill. The skill must be one that has already proven very useful in the campaign for their cause, and once a skill is so designated, it cannot be changed.',
            },
            {
                range: '91%+',
                description:
                    "The Warrior cannot be harmed by individuals who represent his opposition. All attacks automatically fail. If you're in the War on Drugs, drug dealers and users cannot harm you when they're attacking you because you're a DEA agent. (If someone who happens to smoke grass decides to kill you for some other reason... well, that's a gray area. The channel may work or may not.) If you're a commie fighting the War on Capitalism, the defenders of capitalism--cops, soldiers, prison guards--cannot physically harm you. Attacks by people who live in a capitalist system, but who are not inherent supporters of the status quo power structure are not affected unless they're attacking you because you're a communist. Note that this protects only against physical harm. Imprisonment, strictly psychological torture and mind-controlling drugs or magick all work fine.",
            },
        ],
    },
]
