export interface Ritual {
    name: string
    power: string
    cost: string
    effect: string
    action: string
}

export interface SimilarityFactor {
    bonus: string
    factor: string
    footnote?: string
}

export interface MagickData {
    chapter: string
    title: string
    intro: string
    natureOfMagick: string
    ritualMagickIntro: string
    adeptMagickIntro: string
    avatarMagickIntro: string
    multipleMagicksIntro: string
    minorRitualsIntro: string
    minorRituals: Ritual[]
    significantRitualsIntro: string
    significantRituals: Ritual[]
    majorRitualsIntro: string
    authenticThaumaturgy: {
        title: string
        description: string
        stats: {
            minor: string
            significant: string
            major: string
            starting: string
            memorizing: string
        }
    }
    proxyRituals: {
        title: string
        intro: string
        minorSignificantIntro: string
        rootedSeed: Ritual
        mirrorOfLies: Ritual
        creating: string
        similarityFactors: SimilarityFactor[]
        strengthening: string
        recognizing: string
        breaking: string
        using: string
        minorEffects: {
            title: string
            consciousnessPeeping: string
            longDistanceBlocking: string
            remoteCharging: string
            tabooFuzz: string
        }
        significantEffects: {
            title: string
            chargeTheft: string
            consciousnessSwapping: string
            deathDumping: string
            tabooDumping: string
            tabooStatic: string
        }
    }
    tiltRituals: {
        title: string
        intro: string
        overview: string
        learning: string
        bonds: {
            title: string
            rules: string
            effects: {
                minor: string
                significant: string
                major: string
            }
        }
        boons: {
            title: string
            rules: string
            effects: {
                minor: string
                significant: string
                major: string
            }
        }
        hexes: {
            title: string
            rules: string
            effects: {
                minor: string
                significant: string
                major: string
            }
        }
        wards: {
            title: string
            rules: string
            effects: {
                minor: string
                significant: string
                major: string
            }
        }
        otherTilts: string
        detecting: string
        renouncing: string
        targeting: string
        tiltsAndProxies: string
        symbolicElements: string
        investedElements: string
        limitsOnElements: string
    }
}

export const MAGICK_DATA: MagickData = {
    chapter: 'CHAPTER NINE',
    title: 'MAGICK',
    intro: "Magick is what happens when the cosmos is consciously channeled by a human being. It is unconscious power filtered and focused by conscious will. 'Magick' is spelled with a 'k' to differentiate it from all the forms of magic practiced by the peoples of Earth that do not have real power in them. In days gone by, many kinds of magic still practiced today had such power. But as the civilizations of Earth have advanced and changed, many older magical traditions lost their potency. Modern practitioners of magick dismiss such traditions as 'old-school.' They call their own workings 'new-wave' or 'postmodern.' Of course, in centuries to come these forms of magick will wax and wane just as the old-school varieties have. They say every generation believes it invented sex. The same is certainly true of magick.",
    natureOfMagick:
        "All magick is sympathetic. It's based on a symbolic relationship between the magickal action and the desired result. Remember voodoo dolls? That's sympathetic magick. You make a symbolic connection between your goal and your will. Magick flows on this path, delivering the result you seek--but only if your will is strong enough to channel the magick where you want it to go, and only if your symbolic connections are significant enough to mark the path the magick must travel. Most magick can be divided into three levels of power: minor, significant, and major. Major magick is potent, rare, and dangerous. Significant magick is restricted to people willing to pursue the subject seriously. Minor magick is easily accessible--assuming you have the will and the knowledge to make it work. Normal people don't. There are also three styles of magick: ritual magick, adept magick, and avatar magick. For some reason the cosmos likes things to come in threes.",
    ritualMagickIntro:
        "Anybody can use minor ritual magick. It helps to believe in what you're doing, of course, but exerting your magickal will is about as difficult as learning to ride a bike. You fall over a lot until you learn to trust your innate sense of equilibrium. Of course, you need a bike--or a ritual. Most rituals are leftovers from old-school, modernist magick, or even older traditions that are non-magickal today. Once they were part of a particular faith, such as tribal magick, Christian exorcism, or Kabbalistic divination. They may even retain the symbolic trappings of their origins. Regardless, they are now merely recipes devoid of meaning or context, and they work for anyone with the stones to try. They are the fragile legacies of once-potent beliefs, and with each century fewer and fewer of them retain their power. (There are also a surprising number of rituals with no known connection to any historical or current culture. Some liken them to 'cheat codes' in computer games--exploitable variables in the framework of our cosmos.) The power of ritual magick is limited, and truly powerful rituals are incredibly rare. But some forms of ritual magick have subtle powers imaginative users can unlock to the detriment of their enemies. Rituals are divided into minor, significant, and major levels of power and importance. Ritual magick relies heavily on symbolic connections. The kinds of Western Hermetic magick that used eye of newt and toe of frog survive today as specific rituals, and they are chock full of bloody sacrifices, burning incense, full moons, and the other trappings of traditional supernatural folklore. Ritual magick is described in this chapter.",
    adeptMagickIntro:
        "Adept magick is for those who are obsessed with a particular worldview, such as the transcendental power of sex, the relationship between commerce and cosmos, or the reckless liberation found in a bottle of liquor. By forcing reality to match their particular view of it, adepts can work magick related to their obsession. Adept magick is much more narrow in scope than ritual magick, because a given adept only accepts his personal worldview and his sphere of magickal influence is limited as a result. But within that narrow worldview, an adept's power can be tremendous. Adept magick does not require the classical mumbo-jumbo and virgin pig's blood often seen in ritual magick. Instead, the adept engages in circumscribed behavior to generate packets of magickal energy known as charges, which he uses to power spells. Charges and spells come in minor, significant, and major forms. Adept magick is described in the Adepts chapter.",
    avatarMagickIntro:
        'Avatar magick has the limited power of ritual magick and the narrow focus of adept magick. In return, however, it does not require an obsessional worldview or the still-beating heart of a sacrificed puppy. Instead of creating a path between will and result, the avatar studies the world around her to recognize the well-worn paths that already exist--and then she studiously walks that path every day of her life. Specifically, the avatar adopts behaviors that are symbolically connected to archetypes of humanity. By bringing these behaviors into her daily life, she stays on her archetypal path and gains magickal abilities as a result. She is simply walking the trail that the collective unconscious has blazed, and she can harness that mass for her own use. Many avatars have no notion that they are following an archetype. They believe they are worshipping a particular religious or folkloric figure--a figure who is really just another way of perceiving a universal archetype. You can be an avatar without truly believing in the agenda of the archetype you follow. Merely the outward symbolic behavior is sufficient. Where the adept is an obsessed visionary, you can be an actor portraying a role. Avatar magick is described in the Avatars chapter.',
    multipleMagicksIntro:
        "The three forms of magick are not exclusionary. You could be an adept, an avatar, and still use ritual magick to boot. Theoretically, you'd be king of the magi. Realistically, you'd be all but bonkers. Both adept and avatar magicks have taboos, and few are in sufficient alignment to avoid distorting and contradictory behaviors. The chances of maintaining any kind of a normal life, career, and so forth are slim at best. Only the most hardcore and mystical can achieve this, and it's a constant struggle. If you want to pursue this, work with your GM to make it part of the story and not just a power trip; be prepared to accept gracefully if the GM doesn't approve it. There are stories in the occult underground of somebody known as the Freak, who is said to be both an Epideromancer and an Avatar of the Mystic Hermaphrodite. If the stories are true, the Freak is tremendously powerful, versatile, dangerous, and scary. To get that way, it has to be dedicated, paranoid, and hate-filled, without one single person in the world it would call a friend. That's the price of having it both ways. The news isn't all bad. Minor ritual magick is easily used by adepts and avatars alike. It's actually easier for them to use ritual magick than it is for other people.",
    minorRitualsIntro:
        "Rituals are powerful magick spells because they're independent: most of them, anyone can use. What nobody can do is make new ones. The art of creating rituals is lost, or has been nullified somehow. Worse, most of the old ones are lost to history. Many of those that remain don't work anymore. But they get passed around anyway by people who claim they work, or heard they work, or believe they work with results too subtle to measure. And the few that work can be corrupted by poor translation, copying, or instruction. There's also no reason to trust that any given ritual does what it says. There are lots of trap rituals out there that hurt you when you use them, even opening you up to possession by unknown forces. Finding a ritual is like finding a slice of pizza in the gutter. Are you hungry enough to eat it? It might be okay, after all. This is why many people in the occult underground don't put much effort into ferreting out rituals. Any given ritual is almost certainly bogus. Those that aren't bogus probably don't do what they claim, and a lot of those are traps. The handful you might find that really work are likely to be mystic cures for warts or something that lets you understand birds. On the other hand, many dukes are obsessive, pure and simple. They chase after fragments of alleged ancient wisdom like they're buying lottery tickets, certain that this time it'll pay off. Sometimes it does. Then everyone wants to steal it. Minor rituals can be used by anyone. Make a Soul check at a -30 shift and the ritual works. If you're an adept, you can opt to spend the minor charge(s) for that ritual and make a Magick check. If you're an avatar, you can just make an Avatar check. Neither has a minimum roll. Both can attempt the -30 Soul check instead if they wish.",
    minorRituals: [
        {
            name: 'POISON WARD',
            power: 'minor',
            cost: '1 minor charge (or Soul check at -30 shift)',
            effect: "This ritual negates the effects of any poisons in a targeted cup. (This includes alcohol, bacteria, viruses and other toxins.) It won't work on food, only on beverages.",
            action: "Before drinking something, rotate the drinking vessel 360 deg clockwise while saying the word 'sushem.' Then rotate the vessel 360 deg counter-clockwise while saying the word 'crechab.'",
        },
        {
            name: 'SNOWBLINDING',
            power: 'minor',
            cost: '1 minor charge (or Soul check at -30 shift)',
            effect: 'The revenants known as Snowfallen cannot approach within a mile of a residence that has been Snowblinded, until the snow has melted and a new snowfall comes along.',
            action: 'Take a pine cone and wrap some of your own hair around it, making sure to get it deep into the center of the cone. On the day of the first snowfall, burn the pine cone while walking around your home or dwelling in a counterclockwise direction.',
        },
        {
            name: 'BACK MONKEY',
            power: 'minor',
            cost: '2 minor charges (or Soul check at -30 shift)',
            effect: "If someone has cast a spell or ritual on you with a duration longer than a month--such as a proxy ritual or a tilt (both are described later)--then Back Monkey shows you the name and face of the duke who put the spell on you. It does not tell you the nature of the magick, only the source, and it only reveals the most recent instance of such magick that's still in effect.",
            action: "Get a fish tank of any size that has at least one living fish swimming in it. Cut your hand lightly and bleed into the water. If there is a long-duration magick on you, the blood takes the form of the source's name and then shifts to depict the source's face. Within fifteen seconds the blood disperses. If no one has put such magick on you, the blood forms a name in Egyptian hieroglyphs and then shows the face of a woman. No one knows who this is, but the best guess is that a long time ago she cast a spell that affects everybody.",
        },
        {
            name: 'PLAGUE OF HICCUPS',
            power: 'minor',
            cost: '2 minor charges (or Soul check at -30 shift)',
            effect: "When the victim of your spell speaks a cursed word or phrase of your choosing, he is immediately struck with hiccups. These convulsions last anywhere from a few minutes to an hour. They eventually fade on their own, but any time the person speaks the phrase or word, the hiccups return. The cursed word or phrase must have at least three syllables, but not more than seven. Example: You want to make someone stop talking about you. Assuming you prepare the mixture correctly and sprinkle it while muttering your own name, the next time the target tries to say something like '(Your Name) is a fraud of monstrous proportions,' he's struck with hiccups midway through his sentence. Forever after, whenever he mentions your name, he's overcome with hiccups.",
            action: "Harvest ten ripe olives on a night of moonless dark. Press them for their oil. Harvest ten apples by the light of the noonday sun, press them for their juice, and ferment it into vinegar. Add this to the oil. Suspend the mixture beneath an icicle and build a fire under it. Do not remove the mixture until it has begun to boil and at least one drop has fallen from the icicle into the mixture. Let the mixture cool, then drink it at sundown. When next you urinate, save the urine. Sprinkle it on the doorstep of the house of the spell's target, while whispering the words you wish to curse.",
        },
        {
            name: 'SEEK THE LOST TOME',
            power: 'minor',
            cost: '2 minor charges (or Soul check at -30 shift)',
            effect: 'This ritual points you in the right direction to find a book you once owned but no longer have. If the book has been destroyed, the ritual materials burst into flame. If you fail the ritual attempt, it points you in a random direction.',
            action: "Copy a particular mystic sigil onto a piece of animal hide using all-natural vegetable inks. Burn the animal hide (it doesn't matter what type of fire) and mix the ashes thoroughly with a different type of ink, this one blue. Then copy the sigil again onto a piece of paper, with the mixture of ink and ash. (It doesn't matter what type of paper.) Wrap the paper tightly around an eagle feather, and suspend the feather and paper from a braided cord the length of all your fingers added together. The cord must have three strands of different materials; it doesn't matter which materials, as long as they're different. Once the feather, paper, and string are prepared, swing them around your head three times clockwise, repeating the phrase 'Ecom Etrubo' once per revolution. Then let the string go. If successful, the string lands in a straight line with the feather pointing in the direction of the book.",
        },
        {
            name: 'ANGEL OF THE ANIMALS',
            power: 'minor',
            cost: '5 minor charges (or Soul check at -30 shift)',
            effect: "This spell attracts all types of animals to the target for a span of eight hours. The animals are not enamored of the person as a person, but as a location. They want to touch him, not obey him. The target finds all types of animal life swarming towards him at top speed. Birds fly at his window and try to get inside to perch on his shoulders and arms. Cats, dogs, and squirrels surround him and climb on him. Flying insects cling to his face as crawling bugs go up his pants legs. Most people panic when suddenly coated with wildlife from head to toe. Most animals fight back with a struggling human. They just know they want to touch him; it doesn't matter if he's alive or dead. Though not directly harmful, this spell is often fatal. Those who struggle are torn apart by a hundred tiny teeth. Those who do not struggle often smother.",
            action: "To put this spell on someone, you must have a part of their body in your possession--loose hair and fingernail clippings work fine. Grind the hair or nails up into a fine powder and mix with two cups of buckwheat flour. Add two tablespoons of butter that were churned under a full moon from the milk of an all-white cow. Add yeast (any kind of yeast is fine) and a teaspoon of salt. Mix all these ingredients, let it rise (covered), and punch it down once. The second time it rises, knead it well and put it in a pan greased with the fat of an animal you hunted yourself. Lance the ring finger of your left hand and write a word on the top of the loaf. (It doesn't matter what word.) Put it in a stove at dawn, over a fire of sandalwood. Remove when it's brown and feed it to the intended target. When you wish the spell to take effect, say the word you wrote in blood.",
        },
        {
            name: 'HARMONIOUS ALIGNMENT',
            power: 'minor',
            cost: '8 minor charges (or Soul check at -30 shift)',
            effect: "If the ritual is cast successfully, the caster gains one significant charge. If an adept uses this ritual, it is considered a violation of his school's taboo (see p. 112). He does not lose the charge gained by the ritual, but he does lose all other charges. Gaining a significant charge in this way violates the adept's obsession with his particular school of magick, since it undermines his certainty that his way is the true way to power. Very few adepts even believe that this ritual exists--it is used almost exclusively by the insular Authentic Thaumaturges (p. 101). Note: Harmonious Alignment is a charging ritual, one of the gateway spells that lets you cast the more powerful, significant rituals. All rituals are rare, but charging rituals are the rarest of the rare. Every duke who knows Harmonious Alignment would, without exception, kill to protect the secret. You might be able to find it described in the Vatican's collection of forbidden occult texts. You might find it buried in the ex-KGB archives that they took from the ex-Nazi occultists after WWII. You might find a copy in the lethally protected library of a world-class occult conspiracy. But it's not in the Library of Congress, it's not in any university collection, and it's not lurking, waiting to be discovered, at the corner used bookstore--and Harmonious Alignment is one of the more accessible charging rituals.",
            action: "The ritual actions required for Harmonious Alignment vary from month to month and depend on the Zodiac sign of the caster. The ritual can be invoked on the date anniversary of the caster's birth. (That is, if you were born on the fourth of July, you can cast it on the fourth of every month. Damn shame if you were born on the thirty-first.) The equipment and actions needed express the difference and the consonance between 'you' (as placed by the time and date of your birth) and 'the world' (as placed by the current time and date). The lexicon for expressing these relationships gets more involved the farther you are from your birthdate. On your birthday, you don't need anything to cast the ritual--you just need to go out under the open sky at noon and say six words in Latin. Six months from your birthday, it requires particular herbs and crystals, a robe of certain colors in certain patterns, made of certain materials, along with an elaborate three-color chalk pattern that must be drawn and then danced upon while reciting a fifty-one word litany (again, in Latin).",
        },
    ],
    significantRitualsIntro:
        "These require significant charges to work, meaning they're mostly reserved for adepts. But their greater power makes them very desirable. The conventional wisdom of the adept underground says there is no way for a non-adept to generate a significant charge. They're wrong, but hardly anyone outside the Authentic Thaumaturges knows the truth.",
    significantRituals: [
        {
            name: 'PROWESS OF SAMSON',
            power: 'significant',
            cost: '1 significant charge',
            effect: "Samson was the Biblical warrior who slew legions in a frenzy, using the jawbone of an ass as a bludgeon. By channeling the warrior prowess that Samson embodies, you can flip-flop all your Struggle rolls for the duration of one combat. By opening yourself up even further to such energy, you can gain a +10% bonus to this combat's Struggle rolls by accepting one failed notch on the Self madness gauge. You can do this up to four times per use of the ritual, with the bonuses being cumulative. You still cannot have more than five failed notches, and you cannot increase your skill above your Body stat. The Prowess of Samson ritual is extremely old. There are reputable reports of it being used as early as 29 B.C. in Rome. (That is, if the word 'reputable' has any meaning at all in the context of mystic history.) Example: Tina dresses up like Samson, complete with fake beard, and jumps her mean ex-boyfriend when he comes to get his Andrew Dice Clay records back. She doesn't have any failed notches in Self, but decides to push the spell. She accepts three failed notches and gains a +30% bonus to her Struggle skill. (With a 15% base skill and Body 45, she can't improve on nature any more than that.) With Struggle 45% plus flipflops, she kicks the shit out of him. The failed notches remain until she removes them in the usual ways, but the ritual's effects disappear when the combat ends.",
            action: 'Cut up a copy of the Old Testament and stitch the pages into a robe using camel hair for thread and a bone needle. (This also works if you sew together your robe from a properly cut set of Torah scrolls.) Put on the robe, along with goat leather sandals. Wear a beard and earlocks. (Fake hair works fine.) Get the jawbone of an ass and try to beat someone to death with it.',
        },
        {
            name: 'PROWESS OF BRUCE LEE',
            power: 'significant',
            cost: '1 significant charge',
            effect: "Identical to Prowess of Samson. No one's exactly sure who has the authority (or knowledge) needed to simply update an ancient spell. The most plausible story is that a demon taught this version to a Dipsomancer, after the boozehound had Soul Sipped away all its guile and cunning. It's also possible that the ritual is generically effective, and can be symbolically customized to whatever badass you want--Samson, Bruce Lee, Michelle Yeoh, Neo, whoever. But no one really knows.",
            action: 'Dress up like Bruce Lee in Enter the Dragon. Take a videocassette of Enter the Dragon and pull out all the tape. Wind the tape around your torso and limbs. Start hitting someone.',
        },
        {
            name: 'SCURVY LIVESTOCK',
            power: 'significant',
            cost: '1 significant charge',
            effect: "The livestock owned or tended by the target sicken: cows give sour milk, sheep get patchy, piglets fail to thrive. Some die, possibly many if the spell works well. (Sure, this doesn't seem particularly impressive today. But in the Middle Ages it was one of the all-time greats.)",
            action: "Collect yellow phlegm from a sick woman who has at least one living child. Mix it with honey and wine. Take the resulting mixture into the fields of your enemy on a full moon night and boil it while chanting 'sheckaret tyveena, sheckaret tyvanee' over and over, until the mixture completely evaporates.",
        },
        {
            name: 'SPELLBREAKER',
            power: 'significant',
            cost: '2 significant charges',
            effect: "If successful, this removes the lingering effects of any spell that has been cast on you, within a few limits. It won't get rid of creatures who were summoned by magick: the spell summoned the creature, but ceased when the creature was attached to you. It also won't undo physical damage or death caused by magick. However, it could be used to undo the effects of Psychotrauma, Body Melting, or that pesky Plague of Hiccups. You can only use this spell on yourself.",
            action: "Take a live starfish and lace its five legs between the five fingers of your left hand. With your right hand, make the 'fig sign'--a clenched fist with your thumb between your first and middle fingers. As you make this sign, clench your left hand and crush the starfish.",
        },
        {
            name: 'WASHING YOUR LUCK',
            power: 'significant',
            cost: '3 significant charges',
            effect: "Your next three matched failures become matched successes at the same level they were rolled. A failed roll of 88 is treated as a successful roll of 88. The GM decides what constitute valid mementos for this spell. Any situation that gave you a failed madness notch is a good candidate. You don't know if the items work until you try.",
            action: "You need three items that were present and associated with three separate failures in your life, such as the shirt you were wearing when you got arrested, the deck of cards you used when you lost all that money on three aces, or the ring she gave back when she decided not to marry you. Bitter little mementos like that. You also need ten straight pins, a hammer, an anvil, a black Magic Marker (Magic Marker brand pen), and some matches. Finally, the ritual requires a working bathtub or basin of some sort. To cast the spell, stick a pin through the skin on the very tip of each of your fingers. You don't need to draw blood, just get them through that pad of dead skin at the end. (If your fingernails are in the way, they need to be cut.) The pointy ends should be facing your palm. Take the black Magic Marker and draw a thick cross over your mouth, with your lips as one crossbar. You need to have your lips completely covered. (The fumes will make you dizzy, but the ink wears off in a couple days.) Once prepared, put your mementos on the anvil and smash them up good. Then burn them. (Lighter fluid or a blowtorch can be helpful. They have to stay on the anvil, though.) Throughout the smashing and burning, you must continuously chant 'Bad luck comes in threes.' Once the items are reduced to ash and grit, add the ashes to a warm bath and stay in it until your fingers and toes wrinkle up. That's the end. You can't take the pins out until that point, or the ritual is ruined.",
        },
        {
            name: 'LEAD INTO GOLD',
            power: 'significant',
            cost: '4 significant charges',
            effect: "As advertised, this spell turns lead into gold. Not in great quantities, as a rule: a lead coin might just develop a thin coating of gold over its surface. On the other hand, it doesn't take many fishing sinkers to churn up some healthy profits with this spell.",
            action: 'There are countless medieval alchemical recipes for turning lead (or other base metals) into gold. You can look them up in Agrippa, Lull, and Fludd, among other places. Make sure you find the ones that turn lead into gold rather than the ones that give you progressive brain lesions from inhaling mercury fumes.',
        },
        {
            name: 'SUMMON UNSPEAKABLE SERVANT',
            power: 'significant',
            cost: '5 significant charges',
            effect: "Creates the unnatural creature known as an 'unspeakable servant.' The servant obeys its master in all particulars, and can sometimes continue to exist after the master's death. The type of servant you get (Lesser, Greater, or Abominable) depends on the sum of the dice when you rolled to cast the spell. If they add up to four or less, you get a lesser servant. If the sum is between 5 and 10, or if you rolled a low match (11 or 22), you get a greater servant. If the sum is higher than 10, or if you rolled 01, then you get an abominable servant. If your ritual failed then it's a darn shame about that eye. There are rumors that there's a variant on this ritual that lets you use someone else's eye instead of your own, but so far all known experiments in that direction have ended with the servant controlled by the eye donor.",
            action: "Kill a black bull at midnight when the moon is dark. Empty its body of entrails and keep it at body temperature until the moon is half-full and waxing. Then kill a black sheep when the moon is at its zenith. Empty its body of entrails, put the body inside the bull, and keep them at body temperature until the moon is full. Then kill a black rooster when the moon is at its zenith, gut the body, put the rooster in the sheep and the sheep in the bull, cover and keep warm until the moon is dark again. At midnight during the dark of the moon, pluck out either one of your eyes, place it in the rooster's body, put the rooster in the sheep and the sheep in the bull, and keep them warm for one lunar month. At that time, two months after you started the process, the spell is completed and your unspeakable servant hatches from within the bodies. (This ritual action works only for female dukes. If a man wishes to summon an unspeakable servant, he uses a cow, a ram, and a chicken instead of a bull, a sheep, and a rooster.)",
        },
        {
            name: 'CREATE HOMUNCULUS',
            power: 'significant',
            cost: '8 significant charges',
            effect: "Creates a miniature human being roughly the size of a pint flask, or of a classic twelve-inch G.I. Joe doll. This homunculus is a smaller copy of yourself, the only difference being that his Body score is yours divided by five. Any damage the homunculus takes affects you as if it was five times that amount. Homunculi must obey any command their creator gives them, and can learn any skill their creator can teach them. Only very stupid adepts teach their homunculi anything at all about magick, since most homunculi are also born with the instinctive knowledge that they will be free upon their creator's death. That damage-transfer thing is only one way, so it's a good idea to make your first command to the homunculus, 'Never harm me.' If you really want a miniature version of yourself who knows all your secrets and has a lot to gain from your death, there you go. Enjoy.",
            action: 'Only males can make homunculi with this ritual. Blow a glass pint flask during the full moon using sand collected from under high tide. Masturbate into it at the dark of the moon, and vacuum-seal the flask using a magnet as the stopper, pointing the positive pole of the magnet into the flask. Bury the flask under a pile of horse manure deposited by a horse with hair the color of your own. After forty days, drill a hole in the stopper and immediately fill the flask with your blood, taken from the femoral artery. You should see a human-shaped blood clot form in the center of the flask, shining with its own light. Once a week, refill the flask with your blood, as above. At the end of forty weeks, dissolve the flask using your own stomach acid. Do not expose the flask to light at any time during this process, and make sure that the flask remains at blood warmth for the entire period.',
        },
    ],
    majorRitualsIntro:
        "If any major rituals survived to the present day, those who have them are keeping quiet. The ritual that appears most frequently in gossip and speculation is called 'Resurrection Body' or 'The Philosopher's Stone'--a spell that transforms the user's body into an immortal, impervious, flawless vessel. (See I Corinthians 15: 40-49.) A close second is 'Summon Archangel.' Supposedly this spell allows a sorcerer to both call and command an 'archangel'--not a demon, ghost, or spirit of the departed, but the greater immaterial spirits that command and control them beyond the veil. Many speculate that these 'archangels' are what demons call 'the cruel ones.'",
    authenticThaumaturgy: {
        title: 'AUTHENTIC THAUMATURGY',
        description:
            "If you meet an old-school occultist who can actually accomplish magickal effects, it's almost certainly because that person practices Authentic Thaumaturgy--even if he or she knows it by a different name, such as Santeria or O.T.O. workings. This is very much like a school of magick, but at the same time it's less restrictive and less versatile. Thaumaturgy is based entirely on rituals. There is no underlying ethos or contradiction or paradox--and therefore no taboos. On the other hand, there's no random magick, and the spells generally take a long, long time to cast. Authentic Thaumaturgy is a Mind-based skill, and it does not have to be an obsession skill. It is possible for a Thaumaturge to eventually learn an adept school of magick while retaining their Thaumaturgy abilities, but adepts can't learn Authentic Thaumaturgy. A practice can be subsumed into a differing worldview, but a worldview can't accept a differing practice. Most Authentic Thaumaturges are familiar with Tilt rituals, described later in this chapter. A group of Thaumaturges in Los Angeles discovered and formalized Tilts in the late 1980s while trying to create new rituals, and soon the word got out into the occult underground. Thaumaturges from other traditions may have been using Tilts for centuries.",
        stats: {
            minor: 'Thaumaturges do not use minor charges. Instead, they cast minor rituals simply by performing the actions and making an Authentic Thaumaturgy check with no penalty to the roll.',
            significant:
                "Thaumaturges use a secret ritual--such as Harmonious Alignment (see p. 98)--to generate significant charges. Charging rituals are among the most carefully protected secrets in the occult underground. The common wisdom of the adept underground is that such a thing simply could not work, ever. In reality, they do work--but using one breaks an adept's taboo, regardless of his school. Most charging rituals are either difficult, dangerous, or limited, however.",
            major: "If there's a ritual for gaining a major charge, it's lost for good. Which is just as well, since no one seems to know of any major rituals, either.",
            starting:
                "Beginning Thaumaturges start out with no charges and three minor rituals of the GM's choosing. Other rituals must be acquired during the course of play--and be aware that charging rituals are among the most closely guarded secrets in the occult underground. Starting off in a Thaumaturgy cabal helps.",
            memorizing:
                "Instead of lugging around moldering books and scrolls, you can memorize rituals for ease of use. Memorized rituals still require the same procedures, but you can cast them without having a copy of the ritual at hand. Given that most rituals run for pages and pages of rather hermetic text with a frequent disdain for niceties such as recipes, precise measurements, or step-by-step instructions, the task of committing a ritual to memory in a way that preserves its symbolic penumbra is a daunting one. Mere rote memorization of the text itself would help you to write it down again, but isn't as useful when you're swinging a dead dog around your head and have to recall the names inscribed on the Pillars of Wisdom with meaningful understanding of their historical context and folkloric resonance. Thaumaturges can memorize a ritual by spending experience points. (Non-Thaumaturges may do so at the GM's discretion.) As a rough guide, each ritual costs 1-5XP to memorize depending on complexity. Rituals that require little time or materials, such as Poison Ward (p. 96), only cost 1 XP. Angel of the Animals (p. 98) would cost 3XP, while Harmonious Alignment (p. 98) would be 5XP, owing to its substantial complexity and variable content.",
        },
    },
    proxyRituals: {
        title: 'PROXY RITUALS',
        intro: "You can fool the cosmos into believing you are someone else by making that person your symbolic proxy. When people target you with magick, they might really target your proxy without knowing it. It's like changing your phone number to that of your worst enemy, so all those angry crank calls you normally get are redirected to your enemy instead. Although it's possible for two people to work together and become each other's proxy, this is very rare. Usually you make someone your proxy in secret, because you want the bad things that are happening to you to happen to them instead. You can even make multiple proxies of yourself, increasing the chances that someone else takes the hit for you. Proxy rituals are how you make this happen. There is an entire class of rituals that create the proxy relationship, modify it, and exploit it. They work by building symbolic connections between two identities. The more the identities resemble each other, the stronger the connection. Proxies work both ways, but only for those who know the proxy ritual is in effect. If someone makes you their proxy, you can only use him as your proxy if you are aware of the connection. Otherwise, it's a one-way street. This makes proxying infants very attractive. The spell activates before they're old enough to understand what's happening, and they grow up ignorant of the mystical bond you've snared them with. Proxy magick is exploitive. Irresponsible use triggers madness checks. Use with caution.",
        minorSignificantIntro:
            "The proxy bond can operate at one of two levels, minor and significant. A minor proxy can redirect supernatural surveillance and, for adepts and avatars, charges and taboos. But the significant proxy is more intense. It can really harm a proxied duke by stealing his charges, breaking his taboo, or even getting him to die in your place. (Supposedly there are major proxies, where you actually absorb the target physically, mentally, and mystically but he still functions as a proxy. It'd be like changing your phone number to that of your enemy, then magickally eating both him and his phone so he's locked inside your head forever, taking those angry calls for you and swiftly going mad while you laugh and laugh. But no one's seen a functioning major proxy ritual in centuries.) Minor proxy bonds are created by a variety of minor rituals. They require 3-6 minor charges and a varying amount of hocus-pocus. The Corsican Experiment, for example, requires only a ten-line Latin spell and one troy ounce of dirt from Italy. Le Chevalier is more complicated, involving ornate mystic patterns, dances, invocations to different Voudoun loa, and a baffling array of fiddly little material sacrifices--plus it can only be cast in a barn. Significant proxy bonds are created the same way, but require significant rituals. They're quite baroque. For example, Geminition can only be cast at night when the constellation of Gemini is visible. It must be performed under the open sky, and you need two agates and fourteen fresh wild gladiolus blossoms. There's also a lengthy chant in Attic Greek. The Soul's Mirror can be cast at any time of the year, but you're going to be drawing symbols in your own blood, burning specially-made beeswax candles at both ends, and spelling things out with the shed skins of snakes. There's also more chanting: antique Mandarin this time. (Most people just sound it out.) In any event, these rituals cost 2-4 significant charges. GMs should make up their own proxy rituals. The simpler the ritual, the more charges it costs. The more weird behavioral hoops you jump through, the cheaper it should be. Here are two examples.",
        rootedSeed: {
            name: 'THE ROOTED SEED',
            power: 'minor',
            cost: '4 minor charges',
            effect: 'You conceive a child who is your minor proxy.',
            action: 'Construct two full-face masks covered in the shards of a single broken mirror. The mask can have no holes in it, and therefore covers the eyes, nose, and mouth, though not so tightly as to hamper breathing. A man and a woman, either of whom must be the caster, put on the masks and bind their wrists and ankles together into four reversed pairs with twine soaked in menstrual blood from the woman and semen from the man. (The fluids need to be fresh at the time of soaking, but once prepared the twine can be used anytime and repeatedly if needed.) They then have sex while the woman is ovulating in hopes of conception, which is not guaranteed by the ritual. Chance of conception is up to the GM.',
        },
        mirrorOfLies: {
            name: 'MIRROR OF LIES',
            power: 'significant',
            cost: '2 significant charges',
            effect: 'Your target becomes your significant proxy.',
            action: "Choose seven people who are close friends or family of your target. Within a one-day period, communicate with all seven in such a way that they believe you are actually the target. You might call them posing as the target, send them an email from the target's own account, or disguise yourself magickally and say hello. As long as you have some sort of communication with them and they accept it believing you are your target, the ritual works.",
        },
        creating:
            "When you perform a proxy ritual, you gain a Soul-based skill called Proxy of (Other's Name). The skill's rating depends on how many Similarity Factors there are, as listed on the nearby table. These factors are cumulative, so add up the ones that fit and the total is your Proxy skill rating. Regardless, the skill cannot be higher than your Soul stat.",
        similarityFactors: [
            {
                bonus: '50%',
                factor: 'Proxies are blood relatives at one remove (parent/child, siblings)',
            },
            { bonus: '40%', factor: 'Names are identical' },
            {
                bonus: '40%',
                factor: 'Proxies are blood relatives at two removes (aunt/niece, grandparent/grandchild, cousins)',
            },
            { bonus: '40%', factor: 'Both proxies donate blood to each other' },
            {
                bonus: '30%**',
                factor: "Close coincidence (live at the same house, share a birthday, parents' first names were the same, have had a lover in common)",
                footnote:
                    '** This bonus is gained only for a participant who is aware of it during the ritual casting.',
            },
            { bonus: '30%', factor: 'Names are anagrams of one another' },
            {
                bonus: '20%',
                factor: 'Proxies are blood relatives at more than two removes',
            },
            { bonus: '20%', factor: 'One proxy donates blood to the other' },
            {
                bonus: '20%**',
                factor: 'Anagram coincidences (Social Security Numbers or phone numbers are same digits in different order, anagram parent names)',
                footnote:
                    '** This bonus is gained only for a participant who is aware of it during the ritual casting.',
            },
            {
                bonus: '15%**',
                factor: 'Mild coincidence (same apartment number, share a zodiac sign)',
            },
            {
                bonus: '15%*',
                factor: 'One participant has a statue, painting or other artistic representation of the other, which was present during the ritual',
                footnote:
                    '* This bonus is given only to a participant who is actively putting forth the effort: dressing, disguising, participating, or procuring art.',
            },
            {
                bonus: '10%*',
                factor: 'One proxy changes appearance to resemble the other',
            },
            { bonus: '10%*', factor: 'Proxy is present at the ceremony' },
            {
                bonus: '10%',
                factor: 'Each significant charge spent during the proxy ritual',
            },
            {
                bonus: '5%*',
                factor: 'One participant wears the clothes of the other during the ritual',
            },
        ],
        strengthening:
            "Your Proxy skill is a skill like any other, and can be improved in the normal ways. You can also temporarily improve your Proxy skill for a single check: concentrating on a mirror while rolling gives a temporary +5% skill shift; spending a minor charge gives a +10% shift; sitting in a room completely lined with mirrors gives a +15% shift. These modifications still can't boost a skill higher than your Soul stat, however.",
        recognizing:
            "If you have secretly been made a Proxy of someone else, there are several ways to find out. The most obvious way is for you to notice all the strange and terrible things that happen to you--if you're a duke, you'll probably realize what's happening. Various forms of divination or mystic seeing, such as the Aura Sight skill, can reveal that you're a proxy. The GM can give you an occasional Soul check to get a freaky feeling that something is magickally screwy with you. Finally, you can find a suitable ritual such as Back Monkey (p. 97). Realizing you're a proxy is one thing. Figuring out who you're a proxy of is quite another. There are billions of people on this planet, and figuring out just which one is using you as a psychic compost heap can be a substantial chore. Once you do figure out who your other half is, however, you can turn the tables. As soon as you correctly figure out who your tormentor is, the GM gives you the same Proxy skill that the other fellow initially had. (If he's smart, he's pumped it up since then, of course.) Your bond to him is the same as his bond to you--that is, if he cast a significant proxy ritual then you can use all the significant tricks and traps on him. If he used a minor ritual, it's just the lesser stuff.",
        breaking:
            "If you have a Proxy skill, you can try to destroy the magickal connection. Until you actually have the skill, however, you can't do a thing. To break the connection, you spend experience points. Each point you spend lowers your Proxy skill by five points. When your skill reaches zero, the connection is severed and can only be created again from scratch. This means that while your Proxy skill is dropping, the other person's Proxy skill remains the same. You aren't weakening the connection. You're just weakening your control over the connection. The lower your skill goes, the more power the other person has over you. In other words, things are going to get worse before they get better. Spending the points is just the mechanic. It represents your active, symbolic attempts to break free of the magickal entanglement by distorting the connection between the two identities. You must decide what actions you take, and your GM has to approve them to spend the points. Examples include changing one's name and appearance, acting in a fashion contrary to the co-proxy, or symbolically dedicating oneself to a new identity (getting baptized into a new religion, for example). Zilching out isn't the only way out of a proxy bond. The simplest way is to kill your partner--but many people lack the guts or wherewithal for such drastic measures. It might be possible to get the proxy broken through other paranormal means; the ritual Spellbreaker could probably do it. But instead of getting out of it, some proxies get into it. They strengthen the bond until they're the dominant partner and can screw up the other with impunity. Even if you don't surpass your fellow proxy, upping the ante makes many of his powers less reliable.",
        using: "Once the proxy bond is established, you can use proxy effects to exploit it. This usually just requires a check against your Proxy skill. Some effects require you to succeed at a proxy struggle. This means you make a Proxy skill check with a minimum roll of your proxy's skill. If Sam has Proxy Fred: 80% and Fred has Proxy Sam: 50%, Sam has to roll between 51-80 to succeed. If your proxy doesn't have a Proxy skill, his effective skill rating is 0%. No proxy effects require any ritual actions. Will it and it is so. Nonetheless, many people have ritual actions they've been taught to create the effects, and they do them faithfully. It's just bad information that has been passed around. To use a proxy effect, you must know that you can. Many aspiring proxies are ignorant of the full menu, as it were, because there's no definitive guide to this process. No proxy knowledge is automatic or intrinsic to the experience except for Long Distance Spell Blocking, which works even for proxies who don't know they're proxies.",
        minorEffects: {
            title: 'MINOR EFFECTS',
            consciousnessPeeping:
                "With a successful Proxy check, you get a vague sense of your proxy's situation. This could be a blurry vision of what he's seeing (or dreaming, if he's asleep), vague sounds, or an emotional impression. If your proxy knows about you, he can automatically take this chance to get a look into your life too, but if he's an ignorant proxy he might only get a vaguely uneasy and paranoid sensation.",
            longDistanceBlocking:
                "This effect is automatic and unconscious. Whenever someone tries to use magick on you from a great distance--ritual, channel, spell or whatever--they might target your proxy instead. The chance of them getting a targeting lock on you, and not a proxy, is equal to 100% divided by the number of proxies you're involved with. For the purpose of this calculation, you're considered one proxy. So if you have one proxy (plus yourself), the chance of an accurate reading is 50% (100/2). If you have three proxies (plus yourself), the attempt has only a 25% chance of reading you (100/4). If the roll fails, the attempt works on a random proxy connected to you instead. This cannot be used against spells cast in your presence. If some gutter-adept is flinging blast spells at you from across the room, your proxy won't protect you. However, if he's using long-distance blasts (see p. 115) then he might hit your proxy by mistake. This is the one effect that still protects ignorant proxies. Even if I don't know someone's proxied me, there's that chance that a divination or distance blast aimed at me hits my proxy. This is one reason that people who proxy infants tend to target infants who they think won't grow up to be dukes--which, to be fair, is most of them.",
            remoteCharging:
                "If you and your proxy are both adepts of the same school, he can perform charging actions for you. This works for schools whose charge concept is externally focused, where you get your 'juice' from something other than yourself. Thus, remote charging works for Bibliomancy, Cliomancy, Iconomancy, Plutomancy, and Videomancy. If the charge structure is based on personal experience or sacrifice, proxy charging doesn't work. The personal attunement simply isn't adequate: you can fool a few mundane details of the world, but you can't fool the power of raw magick. It therefore does not work for Dipsomancy, Entropomancy, Epideromancy, Mechanomancy, Narco-Alchemy, Personamancy, Pornomancy, or Urbanomancy. In any event, remote charge can only be done with the voluntary cooperation of your proxy.",
            tabooFuzz:
                "If you're proxied to an adept or avatar and break his taboo while you're concentrating on the proxy connection, make a roll. This is a proxy struggle, as described earlier. If you win the struggle he gets tabooed--but only a little. An adept loses one significant charge, or a minor one if he has no significant charges. An avatar can't use any channels for the next five minutes or so. In either case, the proxy doesn't know what has happened, but he probably feels something weird. A low-ranked Helplessness check may be in order, depending on the situation.",
        },
        significantEffects: {
            title: 'SIGNIFICANT EFFECTS',
            chargeTheft:
                "If you're proxied to an adept and you beat him at a proxy struggle, you can steal one minor charge from him. If all he has are significant charges, you break one of them up, taking one minor and leaving him nine minors.",
            consciousnessSwapping:
                "A higher form of Consciousness Peeping, this lets you actually take over your proxy's body while he takes over yours. Anyone who wants to do this has to win a proxy struggle. It lasts a number of minutes equal to the successful percentile roll. Doing this on an unsuspecting person gives him a rank-9 Unnatural check and a rank-4 Helplessness check. (Depending on what circumstances you put him in, more checks could be on the way.) Doing this to someone who expects it, or who has experienced it before, inflicts a rank-4 Unnatural check only.",
            deathDumping:
                "Here's the big one. If you die, you can make one last Proxy roll. This is like a proxy struggle, but instead of getting a skill success higher than your proxy's skill, it has to be higher than his Soul stat. If you can beat that, he dies instead. Successfully using this ability is a rank-7 Violence check.",
            tabooDumping:
                "If you're an adept or avatar who really, really wants to break taboo, you can try to convince the universe that it was really your Proxy who did it. If you get a matched success or a crit, it works perfectly: you break the rules and get away clean. If your Proxy is practicing the same course of magick, he suffers the problems attendant on taboo breaking. If it's a normal success, you confuse the universe the wrong way. You commit the taboo without penalty, but you cannot use your adept or avatar power for a number of minutes equal to the percentile roll. For that time, you're just an ordinary person. If you fail, you're tabooed and that's it.",
            tabooStatic:
                "If you have a significant proxy who's an adept and you break taboo while concentrating on the connection, you can mess him up good. If you win a proxy struggle, he loses all charges. If you don't win a proxy struggle but it's good enough to still be a success, it's like winning a proxy struggle for the minor version of Taboo Static. Against avatars, this is rather less effective. Winning the struggle bars him from using his powers for an hour. A normal success has no effect.",
        },
    },
    tiltRituals: {
        title: 'TILT RITUALS',
        intro: "Similar to Proxy rituals, Tilt rituals require you to make a symbolic act tied to a desired outcome. A successful Tilt shifts the odds slightly in your favor within the context of your goal, or cause the odds to shift slightly against your enemy. Unlike Proxy Rituals, Tilting does not require any charges. On the other hand, it isn't nearly as powerful. You also need a Soul stat of 60 or higher to make use of Tilts. Tilting is at heart a sort of freestyle version of ritual magick. It's the closest thing to simply creating a ritual that you can do. Unlike rituals, however, a given Tilt isn't easy to repeat.",
        overview:
            "For example, let's say you want to put a whammy on an enemy--you want to hobble him in some fashion. The appropriate Tilt is known as a Hex, and it can force the target to flip-flop an important roll if that result is worse than the unmodified roll. To pull this off, you ideally want to have your target be a willing participant in the Tilt attempt. Obviously, this works better with allies for whom you want to generate a useful Tilt. Short of that, you do what you can. A Tilt attempt is mostly composed of assembling symbolic elements that represent the Tilt at hand. Those appear in more detail later, but for purposes of our example let's say that you want to Hex an Epideromancer so that the next time you attack him, the Hex goes off. You need symbolic elements that represent yourself, your target, the context in which it activates (your planned ambush), and the Hex itself. The more elements you have, the better the chance of your Tilt succeeding, and you can use up to five elements for each of the four categories you're working with. So you use the following: Yourself: Your name, a photograph of you in a pose of strength, a lock of your hair, your credit card, and your favorite shirt. Your Target: His name, a bit of his skin, a photograph you secretly took of him looking shocked when your accomplice spilled a glass of wine on him in a restaurant, a printout of an email he sent wherein he expresses his anxiety over your recent actions, and the corpse of his dog--whom you killed. The Context: A videotape of the movie The Most Dangerous Game, the bear trap you killed his dog with, a shield made of tissue, an insoluble maze drawn on a napkin he left behind in the restaurant, and a written description of the place where you plan to ambush him, which you read aloud. The Tilt: A broken mirror, a three-leaf clover, a banana peel, itching powder, and a joy buzzer. With your symbolic elements assembled, you work up plans for a ritual that uses all of these elements. Typically you set the items up into four distinct groups to strengthen their respective symbologies, then perform actions appropriate to each group. A verbal component in which you intone your names and the description of the ambush site would also be part of this, along with general statements about how powerful you are and how your enemy is as nothing; talking smack WWF-style is entirely appropriate. In the course of the ritual you might want to piss on his dog's corpse, eat the bit of flesh, read the email aloud in a mocking, derisive tone while your allies laugh heartily, play the hunting-humans sequence of the movie on a handy television set (preferably one with a big screen and a subwoofer), slice the tissue shield with your credit card and wrap the pieces in your shirt, and so forth. Your every action should serve to reinforce and make explicit the symbolic links between your elements and what you want them to represent. Needless to say, you better do all this in the privacy of your own home. If all goes well, you're ready. When you ambush the fleshworker, hopefully his first attempt at getting off a spell is flip-flopped into a disastrous failure and you smear his brains across the pavement. Of course, he still might get away. But you've also done a Tilt that establishes a Bond with your allies, one that places a Boon on all of you, and for good measure you've put a Ward on your apartment so if he survives and comes after you he gets whammed again. (If you really want to jack him up, use a Proxy Ritual to make yourself a proxy of your target so that it's like he actually is participating in the Tilt attempt.) In short, you've performed a bunch of ritual, symbolic actions that shift the odds of the conflict in your favor.",
        learning:
            "Simply having a Soul of 60 is not enough to Tilt--you have to learn how to do it. It's not something you can pick up from reading about it, either. In fact, the only way to learn Tilting is to be Tilted by someone else. Specifically, you must be a consenting target for a Tilt, and you must be present for the attempt and participate in it. If the attempt is successful, congratulations: you're now ready to try a Tilt yourself. After you've done it yourself successfully one time, you can Tilt other people and teach them to do it, too. (Although there are different kinds of Tilts, you don't have to learn each one; just getting the basic knack of Tilting is enough to allow you to perform any kind of Tilt, since they all function on the same principle.) Generally speaking, however, normal people are not going to give much credence to Tilting. It involves a lot of ritual mumbo-jumbo and when you're done, nothing in particular occurs. Even when the Tilt goes off, the only result is a shift of probabilities, not a blast of sourceless light or a sudden, inexplicable injury. The GM should think carefully before allowing Tilts into a campaign. They are not so powerful as to become unbalancing, but they can be time-consuming to deal with and you may not want to be bothered. On the other hand, they can be a lot of fun, and can introduce interesting subplots into your campaign. Tilts can also have different levels of power (minor, significant, and major), and you should determine which level you're comfortable with allowing. If you wish, you may decide that each level of Tilt power is a separate learning process, so that characters can only use the power level that they've been taught. If you are just starting your campaign, you should generally not allow any beginning character to know how to Tilt. It's something that should be introduced in play, probably by a GMC patron. Although some sample Tilts are provided, the GM should consider using them in unpredictable ways. A Tilt is essentially a symbolic connection between a human and the cosmos, but one that the cosmos doesn't necessarily appreciate; establishing such a connection may attract unwanted attention, make the Tilter more vulnerable to magickal detection or attack, or simply make things a little more interesting. Common Tilts: There are four common types of Tilts. A Tilt can be used at three levels of power as noted above, each of which includes the effects of the lower levels in addition to their own. The GM determines which levels of Tilts you have access to. Tilts do not produce Unnatural stress checks unless otherwise noted. They generally just seem like good or bad luck, not the result of magickal will.",
        bonds: {
            title: 'BONDS',
            rules: "You may form a Bond between yourself and one or more willing targets, but you may only belong to one Bond at a time; typically, a group of like-minded individuals forms a single Bond that unites them symbolically. You should choose a name for your Bond, though if your group already has a cabal name, that'll be fine. You cannot attempt a Bond for which you are not one of the targets. To make the Bond, you must perform a Tilt ritual in which every desired Bond member is a target. This means you need a set of symbolic elements for each target, though you only need one set for the context and one set for the nature of the Tilt. Each target is rolled separately, meaning some may be Bonded and some may not be. Because a typical Tilt attempt takes an hour or more, be prepared to spend most of a day making the attempt if you have a lot of people to Bond. A Bond must be renewed at the start of every quarterly season on an appropriate date chosen by the Tilter; solstices and the like are convenient, as are birthdays of Bond members if they're close enough to the start of the seasons. Once you choose a date, you need to stick to it in future attempts. A Bond can be shattered in a number of ways: 1) The Bond is not renewed. 2) None of the target attempts succeed. 3) Only one target is successfully re-Bonded. 4) A Bonded member takes a direct, detrimental action against a fellow Bonded member. If the Bond is shattered, every member suffers an Unnatural stress check equal in rank to the number of former members in the Bond, and any current Tilts affecting the Bonded group are renounced. If a Bond is only partially renewed--that is, if at least two current Bonded members are re-Bonded but one or more other current ones are not--then it is not shattered, but excluded members may not be re-Bonded until the next season's attempt unless the Bond is shattered or renounced in the interim. Groups who really want to get everyone bonded may choose to abandon the Bond and try again from scratch. A member may renounce the Bond at any time with no penalty.",
            effects: {
                minor: 'Once a month, each member of a Bond may take a shift of up to 5% on a beneficial roll they make that is directed at a fellow Bonded member, such as treating injuries or casting helpful magick; the Bond must be activated before making the die roll.',
                significant:
                    'Once a month, each member of a Bond may treat any single roll as a flip-flop if the roll is made in a combat that includes one or more Bonded allies fighting on your side; the Bond may be activated after you make the die roll.',
                major: 'Once a month, each member of a Bond may flash another single member. A flash is a momentary vision in which the target sees through your eyes for about three seconds. The target knows the source and nature of the flash, but has no other knowledge of your situation except whatever he saw through your eyes. This is typically used when a Bonded member is in danger, but a clever usage would be to scrawl a short message on a napkin and then hold it in front of your eyes before triggering the flash. A flash causes an Unnatural stress check in the target equal in rank to the number of Bonded members.',
            },
        },
        boons: {
            title: 'BOONS',
            rules: 'You may bestow a Boon on yourself or on a single target. A Boon grants a one-time beneficial modifier to a die roll within the context of a specific situation described in the Tilt attempt. The trigger situation must be tied to the influence or action of another person, not a matter of happenstance; a Boon that helped the target when attacked by a particular person would be acceptable, but a Boon that aided the target the next time she happened to be in a car wreck would not be allowed. Once activated or renounced, the Boon is gone. You may not grant another Boon until the current one is gone, nor may you have more than one Boon affecting you at a time. If your target is Bonded, the Boon affects all Bonded members.',
            effects: {
                minor: 'The target may take a positive or negative shift of up to 5% on any single die roll in the appropriate context. The Boon must be activated before making the die roll, but the target may choose the percentage she shifts (1%-5%) after the roll is made--to get a matched result, for example. The target must shift by at least 1% once the Boon is activated.',
                significant:
                    'The target may flip-flop a single roll in the appropriate context. The Boon may be activated after the target makes the die roll.',
                major: 'The target may convert any roll made for any PC or GMC, including herself, in the appropriate context into a critical success. The Boon may be activated after the target makes the die roll.',
            },
        },
        hexes: {
            title: 'HEXES',
            rules: 'You may bestow a Hex on yourself or on a single target. Hexes are otherwise identical to Boons in all respects except their effects.',
            effects: {
                minor: "The target's first major skill check in the appropriate context receives a positive or negative shift of up to 5%; the GM chooses the amount of the shift based on what would be the worst result for the target.",
                significant:
                    "The target's second major skill check in the appropriate context may be flip-flopped by the GM to produce the worst result for the target.",
                major: "The target's third major skill check in the appropriate context is automatically a critical failure.",
            },
        },
        wards: {
            title: 'WARDS',
            rules: 'You may create a Ward on the physical location that is most sacred to you; for the vast majority of people this is their living space, but some might venerate a mystical site of some sort. The GM determines whether your desired location qualifies as the place most sacred to you. A Ward is designed to discourage a particular target from entering your sacred space, or at least to weaken them while there. Once activated or renounced, the Ward is gone. You may only have one Ward in place anywhere at any time. A single location may not have more than one Ward. Although you need to symbolically represent the location for the Tilt context, it is the person you are Warding against who is the target of the attempt. If your target is Bonded, the Ward affects all Bond members.',
            effects: {
                minor: "While in the Warded space, the target's first major skill check receives a positive or negative shift of up to 5%; the GM chooses the amount of the shift based on what would be the worst result for the target. If the target is a Bonded group, only the first major skill check by any member of the Bond in the Warded space is affected, and then the Ward is gone.",
                significant:
                    "While in the Warded space, all of the target's major skill checks are flip-flopped by the GM to produce the worst result. The Ward expires once the target (or targets, if Bonded) leaves the location; she may then immediately re-enter the now un-Warded space if she's clever enough. (The minor effect still occurs, but only for the first roll; that roll may also be flip-flopped.)",
                major: "As soon as the target enters the Warded space, you receive a flash as per the Bond major effect. You see through the target's eyes for three seconds. If the target is a member of a Bond, you do not know which member you're seeing through unless visual cues reveal his identity; if multiple Bonded targets enter the Warded space, you get a separate flash from each of them. You do not suffer an Unnatural check for this flash. The targets are unaware of the flash occurring.",
            },
        },
        otherTilts:
            'Players may design other types of Tilts, subject to the approval of the GM. Gameplay effects of a Tilt should be similar to those given in the examples. Minor effects result in a +/-5% shift, significant ones cause a flip-flop, and major ones either produce an extreme success/failure or may trigger an unusual unnatural phenomenon. Likewise, you should not be able to have more than one of a given type of Tilt active at any time.',
        detecting:
            "Characters with Aura Sight or similar abilities can magickally see Tilts, but only if the Tilt relates to them. Tilts are too subtle to be obvious. Specifically, a character may see a Tilt on himself or on someone he is Bonded to; he may see a Tilt that he has placed on someone else; and he may see a Ward if he is the target or is an inhabitant of the Warded location. At the GM's discretion, significant or major Tilts may be visible to anyone with the appropriate ability.",
        renouncing:
            "You may renounce a Tilt that is currently on you if you put it there. You may also renounce a Tilt on another target if you put it there, but only if the target is a willing and active participant in the attempt to renounce. Either way, renouncement removes the Tilt and its effects immediately. Renouncement takes only a moment and a simple focus of will. To renounce a Tilt placed on you or another target against your will, or of which you were simply ignorant, you must counter it with an opposite Tilt. For example, renouncing a Hex on a given target requires you to grant a Boon to that target; instead of actually having the normal effect of a Boon, the Boon simply negates the Hex. Likewise, renouncing a Ward you didn't create requires you to perform another Ward ritual with the intent of removing the current Ward; if successful, the Ward is removed. Although a successful renouncement attempt usually removes the Tilt with no problems, there may be exceptions. Renouncing your own Bond, for example, is no problem; it's a matter of free will and the rest of the Bonded group may continue on without you. But renouncing the Bond of someone else in your group, which you may do since you all contributed to the Tilt, would qualify as a hostile action and shatter the Bond as described earlier.",
        targeting:
            'Targeting your Tilt is similar to casting a Proxy Ritual, but not identical. To select a target, you assemble a number of Connections; each Connection grants a cumulative percentage chance that the Tilt works on that target. Valid connections and their percentages are: 1) Informed consent from the target: 20%. 2) Physical presence of the target: 5%. 3) Participation by the target: 5%. 4) Symbolic elements: 2% each. Informed consent means the target understands that the Tilter is committing a symbolic act to effect a magickal result, and knows what the result is. Physical presence means the target is in the same immediate area as the Tilter and witnesses the Tilt attempt. Participation means the target joins in the effort. Symbolic elements can include items, actions, or verbalizations that symbolically represent four different categories: The Tilter, The target, The context in which the Tilt is to activate, and The type of Tilt. No single symbolic element category can contribute more than 10% to the Tilt, and no single symbolic element can contribute to more than one category. The Tilter assembles the Connections as desired, to a maximum chance of 70%: 20% for informed consent, 5% each for target presence and participation, and 40% for the symbolic elements. The roll may be modified by magick, passions, or other game effects as normal. You must assemble a list of all the Connections and your GM must approve the list. (There are circumstances in which the attempt can be higher than 70%, described later. No Tilt chance greater than 99% has any additional usefulness, however.) Once all connections for the target or targets are assembled, you may attempt the Tilt. This requires a number of minutes equal to the chance for the attempt; if there are multiple targets (as with a Bond), you must add all the chances together to determine the duration of the Tilt attempt. At the end of that time, you roll against your chance for each target. If you succeed, the Tilt is made. If you fail, you suffer an Unnatural stress check equal in rank to the tens place of your failed Tilt die roll; your targets are unaffected. If you are using a Tilt on multiple targets, it is possible for you to succeed with some but not others. Optional: If you wish and the GM agrees, you may resolve a Tilt on multiple targets with a single die roll; use the lowest single-target chance to determine the outcome. Duration of the Tilt attempt is unchanged, however.',
        tiltsAndProxies:
            "Tilts can be combined with Proxy Rituals to achieve easier results. By making yourself or an accomplice a proxy of your target, you get the benefits of informed consent, physical presence, and participation--that's 30% right there. Become a proxy of your foe, slap a hex on yourself, and then go after him. If he's Bonded, you can Hex yourself and it'll whack him and his Bond because it's like he cast it on himself. To do this, you must make a normal Proxy check in addition to the Tilt check. If you blow the Proxy roll but make the Tilt roll, the Tilt affects you instead. The symbolic elements you choose must represent you or your accomplice--whoever you initially direct the magick at before the proxy bond redirects it. You're fooling your own magick.",
        symbolicElements:
            "Symbolic elements are the most important part of a Tilt attempt. Potentially, anything can qualify as a symbolic element if it would naturally make sense to both the Tilter and the target. They cannot, however, simply agree on an inappropriate element for a planned Tilt and thereby invest it with meaning. The simplest symbolic element is a verbalization, such as speaking the target's name or describing the context of the Tilt. Actions usually include body movements such as walking in circles, shaking hands, or bowing. Items might be photographs of the target or his family, a cup that all targets drink from for a Bond, or blueprints of a location to be Warded. Besides presenting each element to the GM, the Tilter must also symbolically present each element to the cosmos. This requires acknowledging each element in various ways, perhaps by naming elements aloud, incorporating them into gestures, or burning some in a fire. All of these elements are combined into what is, in effect, a ritual. The presentation of this ritual should be carefully planned beforehand and then executed without interruption. If the attempt stops before completion, there is no penalty--but if you try again, you must begin from the beginning.",
        investedElements:
            "You may increase the effectiveness of one or more symbolic elements in a Tilt attempt by investing them with meaning beforehand. Investment represents your ongoing, active efforts to live in a fashion that makes the symbolic element more meaningful to you and to the cosmos. To invest a symbolic element, you must perform a dedicated, symbolic act that demonstrates your ongoing commitment to the element's meaning. For example, if you want to invest a photograph of your enemy, you might carry it with you everywhere you go for a month, sleeping with it under your pillow and kissing it every morning before you get out of bed. Throughout this time, you must continuously focus your intent on the photograph's meaning. If successful, the invested element's contribution to the Tilt chance increases. An invested element contributes 5% to the Tilt chance instead of the normal 2%. You can have up to three invested elements in a Tilt attempt, for a maximum bonus of 15%. (This bonus is included in the 40% maximum for symbolic elements; it simply lets you reach that maximum with fewer elements.) Investing an element is a time-consuming process, and can be dangerous if your enemy discovers what you're doing. If he manages to steal your invested element, he can use it against you with devastating effect, gaining a +15% bonus to any Tilt or magickal attempt he makes against you. The GM decides whether your planned investment is adequate, and can require you to make appropriate madness checks or other rolls during the process.",
        limitsOnElements:
            "A specific symbolic element used in a Tilt attempt can only be used once; once the Tilt is cast, the element's symbolic charge is exhausted and it cannot be used in future attempts, even if the Tilt failed. This means you must constantly procure new items, perform new actions, and write new descriptions for your Tilts. This can be a substantial chore, especially for commonly used Tilts like Bonds and Wards. Some Tilters try to get around this by using durable, high-value items as elements--like expensive jewelry, rare books, or family heirlooms--in hopes that the cosmos will appreciate the sacrifice and allow the item to be reused. GMs should generally not allow this, unless the Tilter is willing to make a substantial sacrifice of some other sort to 'recharge' the item. This could involve performing a separate, difficult ritual, spending experience points, or accepting a permanent penalty to a stat or skill.",
    },
}
