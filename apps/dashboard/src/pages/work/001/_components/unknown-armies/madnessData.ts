export interface StressGaugeInfo {
    axis: string
    description: string
    checks: string[]
    failedNotches: string[]
    hardenedNotches: string[]
}

export const MADNESS_INTRO = {
    chapter: 'CHAPTER FIVE',
    title: 'MADNESS',
    openingParagraphs: [
        "You're going to face a lot of threats out there, and not all of them are physical. You're going to be exposed to stresses that are beyond the normal, experiences that challenge your mind's ability to fit them into your view of how the world works.",
        "These stresses are measured on the Madness Meters. These are five gauges that measure how resilient or susceptible you are to different mental threats. First, let's explain how challenges to your sanity are handled.",
    ],
    stressChecksHeader: 'STRESS CHECKS',
    stressChecksParagraphs: [
        "There are five categories of mental stress: Violence, the Unnatural, Helplessness, Isolation, and Self. It's quite possible to be very casual about, say, Violence, while being a basket case when it comes to the Unnatural.",
        "Each stress has two types of notches you can mark off. Hardened notches represent stress checks you've beaten, and they are numbered 1-10. Failed notches represent stress checks you've blown, and they are numbered 1-5.",
        "Different stresses have different power levels, ranging from 1-10. These are called ranks. The higher the rank, the more extreme the stress and the more you're likely to suffer if you fail the check.",
        "If you already have a hardened notch at the same rank as the stress, and in the same meter, you don't have to roll. You automatically beat the check because you've faced this down before and prevailed. Failed notches don't affect stress checks.",
    ],
    rightColumnParagraphs: [
        "Example: You face a rank-4 Violence check. You have five hardened notches on your Violence meter. You don't have to roll.",
        'If you don\'t have a hardened notch at the rank of the stress check, make a Mind roll. If you succeed, mark off the lowest unmarked "hardened" notch on the appropriate madness meter. If you fail, you mark off the lowest unmarked "failed" notch instead and choose one of three reactions: panic, paralysis, or frenzy; these are discussed more under "Getting Crazy" on p. 69. A failure may have other long-term effects as well.',
        "Example: You face a rank-4 Violence check. You have four hardened notches in Helplessness, but that doesn't do you any good. You only have two hardened notches in Violence. You have to roll against your Mind stat of 58. You roll a 47, and so you mark the third hardened notch under Violence. If you had rolled a 64, you would mark the next failed Violence notch and react accordingly.",
        "It's common to have both hardened and failed notches in the same meter. Someone who's deep in both directions on Isolation probably has a highly ambivalent attitude towards being alone, which is perfectly in character for people who have been repeatedly exposed to that mental stress. Someone with the same situation for Violence feels little or nothing when exposed to most forms of bloodshed, but when something is so shocking that it gets through the hardened barrier, the result is devastating.",
    ],
}

export const STRESS_GAUGES: StressGaugeInfo[] = [
    {
        axis: 'Violence',
        description:
            "You have an instinctive revulsion towards actual violence. It's stressful to hurt others, to watch others get hurt, and to get hurt. This stress also covers the fear of death that everyone suffers from in varying degrees.",
        checks: [
            'Be attacked with a weapon--shot at or slashed.',
            'Witness an act of torture.',
            'Get shot at random. Be tortured briefly.',
            'Kill someone in a fight.',
            'Be present at a massive battle, with hundreds of deaths on both sides.',
            'Perform an act of torture.',
            'Deliberately kill a helpless target.',
            'Get tortured for an hour or longer.',
            'Witness a brutal mass execution.',
            'Watch as someone you love is tortured to death.',
        ],
        failedNotches: [
            "At this level, you're superficially fine. Perhaps you're a little edgy whenever a knife in the room happens to be pointing your direction.",
            "You are very aware of violence, both as it exists and as it is depicted. It strikes you as somewhat odd that so many people don't realize that movie violence is very different from real violence.",
            "You get alert or uneasy every time you see blood, even badly faked blood in a horror flick or when someone cuts a rare steak. Sometimes you have nightmares about violence you've witnessed.",
            "You instinctively take a defensive posture whenever there's a loud noise or raised voice nearby. Your nightmares are frequent, and you have a hard time looking at anyone without imagining (if briefly) what you would do at that moment if they attacked you.",
        ],
        hardenedNotches: [
            "1-3 Superficially, you're much like everyone else.",
            '4-5 Your attitude towards violence shows on your face when the subject comes up in conversation, unless you work to keep it hidden. It might be intensity, or nervousness, or just a grim silence, depending on how you cope.',
            '6-7 Violence is a common feature of your mental landscape. Unlike less-hardened people, you show little reaction at all when it is discussed or depicted in fiction.',
            '8-9 Your callousness shows in your every word and expression unless you make a continuous effort to suppress it. Again, the exact tone is up to you: it could be bitter and harsh, feverish and vehement, or icy cold.',
            "10 It's not hard for people to realize that the deepest horrors of torture and brutality have become commonplace to you, unless you work very, very hard to keep it hidden--which means you come off as tense and guarded all the time. The death of others, or yourself, has no intrinsic significance. You might prefer to stay alive, but it's only a matter of personal taste. Life, in the abstract, doesn't mean anything.",
        ],
    },
    {
        axis: 'Unnatural',
        description:
            "It hurts your brain to think of things that don't belong in your concept of the world. Contemplating infinity for too long, seeing proof that sometimes 2 + 2 = 5, and realizing that magick actually works are all unnatural stresses. It's more subtle and unnerving than Violence. Everyone recognizes that violence exists, even those who are insulated from it. Unnatural stresses don't just attack your idea of safety. They attack your idea of how the universe works.",
        checks: [
            'Experience a preternaturally strong deja vu.',
            'See a creature or machine that cannot logically exist.',
            'Realize that a vision you had of the future has come true.',
            'See convincing proof that 2+2 does not equal 4.',
            'Be successfully attacked with magick.',
            'See someone you know killed by magick, without any visible or "rational" cause.',
            'Have a conversation with a loved one whom you know is dead.',
            'See an animal with human features.',
            'See the dead rise.',
            "Realize that the reason you and your husband of ten years have never had children is that he's not really a human being.",
        ],
        failedNotches: [
            'At this level it\'s pretty hard to tell. Perhaps you become a little superstitious--reading your horoscope daily, watching for "lucky" numbers, avoiding cracks in the sidewalk, etc.',
            'You have a few nightmares, and you are suspicious of and/or fascinated by occult and religious books, places, paraphernalia, and people.',
            'You frequently feel like you\'re being watched, even when there\'s no one around. Sometimes it seems like you hear voices in "white noise"--sounds like the wind in the trees, the sloshing of a washing machine, or the noises of traffic.',
            "The nightmares are frequent, and often you don't know you're dreaming until you jerk awake. Sometimes you feel like there's someone--or something--watching you and you can almost see it out of the corner of your eye. When you whip your head around, there's nothing there.",
        ],
        hardenedNotches: [
            '1-3 There\'s little to distinguish you from the average person, except perhaps a tendency to snort derisively when someone mentions their "intuitions."',
            "4-5 You tend to listen very closely and intently when someone discusses the paranormal or supernatural, trying to figure out if they know something or if they're just talking trash.",
            "6-7 You now know and accept that there are vast, incomprehensible forces governing the universe. It strikes you as odd when people act as if they're in control of their lives: you know better.",
            '8-9 Things that average people consider "meaningless coincidences" strike you as deeply, intensely funny because you see the connections that they do not. You may develop a reputation for laughing inappropriately.',
            '10 You are no longer surprised by violations of ordinary logic. Everything is "normal" to you--talking foliage, spontaneous combustion, and stigmata are as ordinary and reasonable as cars, dogs, and rain.',
        ],
    },
    {
        axis: 'Helplessness',
        description:
            'A sense of control is crucial for feelings of safety, even when it\'s completely unmerited. When you have been challenged by helplessness, you can lose your ability to gauge how "in control" of a situation you are: you may feel powerless when the situation is not completely lost, or you may ignore real impediments from a misplaced sense of capability.',
        checks: [
            'Unintentionally humiliate yourself in public.',
            'Get fired from a job you love.',
            "Fail at something when it's imperative that you succeed.",
            'Get dumped into a pit of maggots.',
            'Spend a month in jail.',
            'Watch a videotape of your spouse committing adultery.',
            'Be placed in a situation where you have to either saw off one of your limbs or die.',
            'Watch someone you love die.',
            'Watch someone you love die because you tried to save them and failed.',
            'Be possessed, yet conscious, as your body commits unspeakable acts against your will.',
        ],
        failedNotches: [
            "At this level you're fairly normal. Perhaps you're a little finicky or meticulous, trying to eliminate the possibility of something going wrong.",
            'You have a tendency to get unreasonably nervous and pessimistic when small things go wrong. You may be irritated if a bus is just a few minutes late, or if your computer freezes up.',
            'You have an intense dislike for surprises, even good ones. They remind you of the essentially unpredictable nature of reality, and that scares and annoys you.',
            "You find it very difficult to trust anything. Your friends, your own abilities, even your memories could be false, waiting to betray you. You have a tendency towards obsessive-compulsive behaviors such as checking the door to your house two or three (or more) times every time you leave to make absolutely certain it's locked. You attempt to be prepared for every eventuality.",
        ],
        hardenedNotches: [
            "1-3 You don't have any major behavior or attitude shifts yet, just minor things. You tend to be pessimistic and fatalistic, perhaps.",
            "4-6 Your fatalism has increased. When things go wrong in a big, bad way, or when trouble comes from a completely unexpected or unlikely source, you handle it with a remarkable lack of affect. (This is not necessarily incongruent with the behaviors of 2+ failed notches: it's perfectly possible to be freakishly calm about big things and freakishly upset about little things.)",
            '7-9 You have a boundless faith in the ability of chaos to screw you over. You can easily believe that even the most suspicious of mishaps is simple random chance. ("So my brake cable snapped and my gas pedal got stuck down to the floor. What makes you think someone tinkered with my car? Shit happens.")',
            '10 The distinction between "intentional" and "accidental" is pretty much lost on you. Maybe you believe that everything is completely predestined, or maybe you believe that everything in the world happens due to chance. The one thing you find hard to swallow is the idea that we are the captains of our fates.',
        ],
    },
    {
        axis: 'Isolation',
        description:
            "Isolation is a subtle danger: it corrodes your sanity by denying you input. You rely on other human beings for feedback. Without the opinions of others, you do not know how to judge yourself. When you become resistant to isolation, you overlook social mores and unwritten rules because you've forgotten how to conform to the expectations of others. If you've suffered from isolation, you become very needy. These are not mutually exclusive: it's possible to be very clingy and still be unable to pick up hints about when your behavior is unacceptable.",
        checks: [
            'Spend a day without seeing anyone you know.',
            'Spend five hours in a sensory-deprivation tank.',
            'Spend three days without talking to another human being.',
            'Be institutionalized by someone you love and trust.',
            'Spend a week in solitary confinement.',
            'See someone you thought you knew intimately behaving in a fashion completely contrary to her normal behavior.',
            "Spend a month in a country where no one speaks your language and where you can't make yourself understood no matter how hard you try.",
            'Be deeply, painfully, and violently betrayed by someone you love.',
            'Be treated like a stranger by your closest friends.',
            'Spend a month in a sensory-deprivation tank.',
        ],
        failedNotches: [
            "You can interact in society and get through your everyday life with no real problems. You're maybe a little shy with people at first, but you feel a kind of gratitude whenever a new acquaintance doesn't reject you.",
            'You\'re a bit nervous around new people, eager to make a good impression. This could be expressed as shyness or through "chatterbox" behaviors.',
            "If you sleep alone, you sometimes suffer from insomnia. Perhaps you don't like silence when you're by yourself, and always keep a television on or a radio playing. Sometimes, when you're not paying attention, you talk to yourself or think out loud.",
            "Sometimes when you're isolated (either all by yourself or surrounded by strangers) you have panic attacks--a sense of intangible, impending doom. Your skin flushes, your breath becomes rapid and labored, you sweat. Simply put, you show the signs of being in mortal danger, when there is no danger around.",
        ],
        hardenedNotches: [
            "1-3 There are no really obvious signs of your experiences. Perhaps you're a little standoffish or curt.",
            "4-5 You can be unthinkingly rude, breaking in during the middle of a conversation before someone's done speaking, scratching yourself in an indelicate fashion, or telling the truth when it isn't diplomatic to do so. (For example, you might blurt out \"Damn that's an ugly haircut!\" instead of saying \"Wow, that's a new look for you, isn't it?\")",
            "6-7 You lack patience with people who don't immediately understand what you're trying to tell them. Your natural inclination is to repeat the same explanations (which are obvious to you) over and over, or just give up. (This is just your first impulse; it can, of course, be overcome if you pay extra attention. In game terms, this means that your Charm or Explain skills aren't penalized any time you make a roll, but you might have a little bit of trouble in casual situations.)",
            "8-9 Unless you're concentrating, you lack dialogue skills. You don't like it when people interrupt, but you frequently interrupt others. You also don't see the point of a lot of social conventions such as clothing, grooming, etc. You might still shave every day, but it all seems a little silly.",
            "10 At some level, you not only don't care what people think about you: you can't understand how anyone could care. You are very aware that people are inherently alone, that we can never really understand anyone or communicate anything but the most rudimentary ideas and feelings. You know everyone is an island, in the final analysis. Especially you.",
        ],
    },
    {
        axis: 'Self',
        description:
            'This is the trickiest one. It\'s your guilt and self-loathing, but it\'s more than that. A major stress is when you find out you\'re not the person you thought you were, by breaking a promise you honestly meant to keep, or by standing idly by when your values (or what you thought were your values) are desecrated. It\'s your sense of alienation from self that provides, perhaps, the deepest terror. Where other meters measure how traumatized you are by things that happen to you, Self measures how traumatized you are by your own reactions to those things. To put it another way, the only thing you can ever really be 100% sure of is "I think, therefore I am." The Self meter measures how uncertain you are about the "I" in that statement.',
        checks: [
            'Break a minor promise.',
            'Be confronted with proof that your self-image is incorrect. ("I\'m very responsible; I\'m sure I\'ve called you back every time I said I would." "Actually, you\'ve blown me off so many times I started keeping track in my journal. Lessee, November 19, December 3... again on December 17... January 9...")',
            'Secretly gratify an urge that is unacceptable to your upbringing and background. (Spit on a cross if Christian, date a person of another race if raised in a racist home, have a homosexual affair if you come from a homophobic background, etc.)',
            'Lie to conceal some aspect of your personality from a close friend or loved one who trusts you implicitly.',
            'Decide not to act on an impulse from your Noble stimulus (see p. 34) because it\'s "too dangerous."',
            'Deliberately deceive someone you love in a way that is certain to cause them terrible pain if they find out.',
            'Discover that you have inadvertently committed an act of cannibalism.',
            'Deliberately act completely contrary to your Noble impulse.',
            'Kill someone you love.',
            "Deliberately destroy everything you've risked your life to support.",
        ],
        failedNotches: [
            'You don\'t have any real kinks yet, but every now and again you feel a sense of dissociation, an eerie moment when you feel alienated from your own character and motivations. "Sure, I know I\'m Greg Stolze," you might think, "but who\'s Greg Stolze?"',
            'The "who am I?" moments come more frequently. You tend to become introspective whenever someone mentions "truth" or "lies" or "promises."',
            'Half the time your words and actions feel oddly forced, fake, or rehearsed to you--as if, rather than yourself, you were an actor playing the role of you.',
            "You frequently feel like you're watching your every action from the outside. You have little or no sense of will or volition: it's as if you're a passive observer, along for the ride while your body goes through the motions.",
        ],
        hardenedNotches: [
            '1-3 There are few external signs of your interior struggle: people may sometimes find you to be a little brittle or "phony"-seeming.',
            '4-5 Even when you\'re telling the truth, people often think you\'re lying, unless you make a particular effort to act "natural."',
            "6-7 You've lost a sense of connection to those who were previously close to you. You can predict the actions of your friends, relatives, or lovers, but you no longer know exactly what you feel about them.",
            "8-9 Half the time, you only know you're telling the truth if you take a minute to think about it. Truth and lies aren't nearly as important as they used to be--back before you quit lying to yourself...",
            '10 Life has been pared down to the essentials for you: you no longer have opinions about music, food, or fashion. You\'ve lost the ability to enjoy or dislike things, because there\'s so little "you" there to interact.',
        ],
    },
]

export const GETTING_CALLOUS = {
    title: 'GETTING CALLOUS',
    text: [
        "Cops, coroners, and social workers know about getting callous. When you've seen enough horror, it loses its power to horrify you. The more hardened notches you have on a single meter, the more it takes for that kind of stress to rip up your head. Once you resist ten incidents on a meter--that is, all ten hardened notches on that gauge are filled in--you're so jaded and blase about it that nothing in that category of stress can endanger your mind.",
        'This is not a good thing.',
        'Mental stress makes us vulnerable. But it also makes us human. If you fill in too many hardened marks, you become so completely callous that you are unable to feel fear at all. That\'s because you are now cut off from a broad range of emotional experiences that everyone else shares. You\'re "hardened" all right: hardened into an emotional fortress, completely isolated, unable to make a fundamental connection with other human beings.',
        "You're a sociopath:",
    ],
    sociopathBullets: [
        'You become a sociopath when you have all ten hardened marks in two or more gauges, or when your total sum of hardened marks exceeds thirty-five.',
        "You can no longer use your passions--the Noble, Rage, and Fear events that represent you at your most intense. You just can't relate to them anymore, and you don't get to flip-flop those passion-related rolls.",
        "If you're an avatar, you cannot use your Avatar skill until you get treatment. Avatars rely on an empathic connection to the global unconsciousness, and sociopaths slam that particular door shut.",
    ],
}

export const GETTING_CRAZY = {
    title: 'GETTING CRAZY',
    paragraphs: [
        'When you fail a stress check, you mark off a failed notch on the appropriate meter. You also freak out in one of three ways: panic, paralysis, and frenzy.',
        'If you panic, you run away at high speed. You can take no action except to run full out in the direction farthest from what made you panic.',
        'On the other hand, disturbing events often produce paralysis: indecision, terror, and a general "deer in the headlights" effect that persists until the stimulus ceases. This can be completely silent, or accompanied by screams and moans.',
        "Frenzy is just what it sounds like. You attack the source of discomfort with any means at your disposal. You can't dodge or attempt any fancy moves, like multiple attacks on a single target. You just shoot or punch or start biting.",
        'You act like this until the stress that triggered the behavior is gone. Until then, you must follow your choice. If you frenzy against someone who can beat the holy heck out of you, you are not able to run away. You fight until you or your opponent is dead.',
        "While you're in this state, you don't have to make any more stress checks. You're too screwed up to process any other stresses.",
        "Example: You swing a lead pipe at an occult weirdo. When you see your pipe nightstick go right through the adept's arm with little apparent effect, you make a rank-3 Unnatural check. You fail the roll and flip your lid, attacking the adept with mindless frenzy. The adept defends herself by using a magickal attack which lets her tear chunks out of you with her bare hands. Being successfully attacked with magick is a rank-5 Unnatural check, but since you are already out of your mind, you don't have to make the roll. You just take the failed notch for the first one.",
    ],
}

export const MENTAL_HELP_PRE = {
    title: 'MENTAL HELP: PRE-INSANITY',
    paragraphs: [
        "You can get counseling to help with your mental problems before you become certifiable--that is, before all the failed notches on one of your meters are filled. To do so, you need a psychotherapist, social worker, philosophical counselor, or another professional you trust. Even if you're a mental-health professional, you cannot perform this on yourself.",
        "The GM decides what your counselor's relevant skill score is. After a few introductory sessions to get trust established, you make a Mind roll and your counselor makes a skill roll on her Psychoanalysis skill for each session.",
    ],
    rules: [
        'Any time either you or your counselor get a matched success, you can erase a hardened notch or a failed notch of your choice.',
        'Any time both you and your counselor succeed, you can erase a hardened notch or a failed notch of your choice.',
        'If you succeed and your counselor fails, you can choose to erase any failed notch.',
        'If you fail and your counselor succeeds, you can choose to erase any hardened notch. (Or choose not to erase any notch--and get a lecture on "resisting therapy.")',
        'Any time both of you get a matched success, you can erase up to three failed or up to three hardened notches in any one gauge. (You cannot erase some of each; excess erasures are lost.)',
    ],
    psychFirstAid:
        "Another option is to get psychological first aid, though this only works to erase failed notches, not hardened ones. If you've got a friend with psychological training, he can attempt to counsel you right away--as long as you talk to him within an hour of your Mind check failure. Anecdotal evidence indicates that people who get counseling right away tend to do better in the long run. After all, if the counselor can put things in perspective right away, it saves the effort of uprooting an entrenched and sick attitude. If you can get counseling that fast, your counselor makes a roll. If he makes any success, you can erase that failed notch.",
}

export const PERMANENT_MADNESS = {
    title: 'PERMANENT MADNESS',
    paragraphs: [
        "Once you have five failed notches marked in a single meter, you don't have to make stress checks when confronted with that stress any more. You just flee, fight, or freeze as if you'd failed the roll. The only exception is when your hardened notches are enough to void the stress check anyway, in which case you suffer no effects at all. Otherwise, you have your short-term freak-out, mark no notches, and life goes on.",
        "Of course, it's not really that simple. The first time you hit five failed notches in a single meter, you pick up some kind of mental aberration. You and the GM should work out your insanity together. Note that a permanent madness should play off your obsession and your passions, because anything that central to your personality is reflected in your disorder. Also keep in mind that insane people can often get along okay (if not very well) in the world. Many go undetected for years, making their mad way through life.",
        "An automatic failure on a meter you've maxed out on doesn't give you another aberration. One per stress is plenty. Some permanent forms of madness include:",
    ],
    forms: [
        {
            name: 'Phobia',
            description:
                "If something drove you mad, it's quite likely you'll develop a debilitating and irrational fear of it. If someone only talks about it or shows you a picture of it, you have to make a Mind check in order to avoid freezing or panicking. If you're exposed to the thing itself, you automatically freak out without making a check.",
        },
        {
            name: 'Trauma Bond',
            description:
                'This is like a phobia, but instead of the actual stimulus, you get scared around something incidental to the trauma. If your father molested you in the mornings before work, you might repress your memories of that event but the smell of brewing coffee would set you off.',
        },
        {
            name: 'Flashbacks',
            description:
                "This is also known as Post-Traumatic Stress Disorder (or PTSD for short). If you're exposed to any element that was present during the trauma, you're in danger of reliving the event. In the example given above, the smell of coffee might sometimes be a perfectly okay scent for you--but other times, it might make you relive the event. Or sometimes you might flash back from hearing footsteps on stairs, or simply from waking up in a bed that reminds you of the bed where the assault took place. There are many examples of combat veterans who flash back at the sound of fireworks, or when in a setting similar to that where combat occurred.",
        },
        {
            name: 'Blackouts',
            description:
                'You can slip into a semi-conscious state and simply wander away in an attempt to flee your past. When you come to, you have no recollection of your flight. These blackouts (or "fugue states") can last for days and cover a lot of territory. You\'re usually non-violent and seem pretty dazed--you\'re just wandering away. Threatening stimuli usually snap you out of a fugue. So can the presence of friends or trusted individuals.',
        },
        {
            name: 'Addictive Behaviors',
            description:
                'You can smother your memories of the past with any one of the countless chemicals available in this modern world. Alcohol is a perennial favorite--powerful and easily available. Marijuana, heroin, and synthetic depressants might appeal to you because they deaden the pain and make everything seem okay. On the other hand, uppers like "drines, speed, or coke give you vital illusions of being in control.',
        },
        {
            name: 'Philia/Obsession',
            description:
                'You may develop an unhealthy affection for an individual, object, or action that you perceive (for whatever reason) to have "saved" you from the trauma. The target of your affection didn\'t necessarily have to save you directly--you see some sort of salvation connection that isn\'t necessarily rational. This philia could result in a desire to constantly be around that person/object/area, or it could result in a compulsive repetition of the saving action. If you said the Lord\'s Prayer when you were "saved," you might develop an obsession with the Lord\'s Prayer, say it constantly, carry a rosary at all times, etc.',
        },
        {
            name: 'Delusions',
            description:
                "You believe something that simply isn't true because it covers the pain. Delusions in response to trauma can range from flat denial to elaborate confabulations that rationalize or justify the experience.",
        },
    ],
}

export const MENTAL_HELP_POST = {
    title: 'MENTAL HELP: POST-INSANITY',
    paragraphs: [
        "\"Permanent madness\" is a bit of a misnomer. It's only permanent if you don't get cured. But curing insanity is no walk in the park. By the time you're badly hung up on an issue, it's sunk deep into your psyche. Seeking professional help at this point is like shutting the gate after the cows have wandered away.",
        "To get rid of a permanent insanity, you need a therapist to rid you of that final, fifth failure notch that drove you over the edge. Your therapist probably suggests residential treatment--often a good idea. You pack up your things, leave your job, and go to live in a residential treatment facility to try and get better. (You can try normal therapy, but as you'll see, it takes a lot longer once you've gone mad.)",
        "Every month of residential treatment, or every six months of non-residential treatment (normal therapy), you make a Mind check while your therapist makes his skill roll. If both of you succeed then you can shake off your insanity and go back to four failed notches in that gauge--you're not stable, but you're okay, and you can leave the residence and go back to normal therapy. If either of you fails, you're still insane. (Matches have no effect on these outcomes.)",
        "Needless to say, it's a good idea to continue normal therapy after this point to work off a few more of those failed notches. Otherwise, all it takes is one failed Mind check on that same old mental stress to knock you back into your insanity again.",
    ],
}

export const SOMETHING_TO_THINK_ABOUT_MADNESS = {
    header: 'SOMETHING TO THINK ABOUT',
    title: 'MISSING MADNESS',
    paragraphs: [
        "We have not included schizophrenia and multiple personalities. A great many people have misperceptions about these disorders, and we don't want to reinforce any incorrect information out there.",
        'Multiple Personality Disorder (or MPD for short) is believed to be the result of severe and repeated traumatic betrayals in childhood. As one professional put it, "people who go through this sort of treatment end up one of three ways: catatonic, dead, or multiple." But you are an adult, not a child, and for better or worse you face your traumas as a grownup.',
        "We also don't want to split your attention. If you're dealing with two personalities, both may become caricatures. Instead of being one person with two personalities, we'd rather see you be one person with twice the personality.",
        "Now that MPD is taken care of, that leaves schizophrenia. The two disorders are often mixed up, because both are injuries to the sense of self. However, where the self fragments into separate selves in the case of a multiple, in the case of a schizophrenic the self is simply fractured and has a difficult time processing the world or interacting with it appropriately. Furthermore, there's strong evidence for a physical, neurological basis for schizophrenia. (The success of certain psychotropic drugs in alleviating its symptoms also argues for a chemical disorder.) While psychological stresses probably play a part in causing the disease to manifest, first it has to be present (albeit dormant) in the chemistry of the brain.",
        "We left schizophrenia out because we don't understand it all that well, and because its effects are so varied and intrusive that it would detract from most stories that did not center on it exclusively.",
        "Both of these cases are suggestions. If you're interested in playing a character who suffers--or who is predisposed to suffer--from such a mental illness, go for it. But the time to make this decision is before you begin, not the heat of play, and you should know something about these illnesses before taking a stab at playing them.",
    ],
}
