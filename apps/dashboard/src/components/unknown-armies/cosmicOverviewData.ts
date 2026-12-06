export interface WitnessData {
    title: string
    paragraphs: string[]
}

export interface CosmicOverviewData {
    bookTitle: string
    chapterNum: string
    chapterTitle: string
    introTitle: string
    introParagraphs: string[]
    witnesses: WitnessData[]
    whatYouKnowIntro: string
    concepts: {
        title: string
        content: string[]
    }[]
    conflict: {
        title: string
        content: string[]
    }
    cosmos: {
        title: string
        content: string[]
    }
    firstAndLastMan: {
        title: string
        content: string[]
    }
    struggle: {
        title: string
        content: string[]
    }
    afterlife: {
        title: string
        content: string[]
    }
    controversy: {
        title: string
        questions: {
            question: string
            answer: string
        }[]
    }
    occultUnderground: {
        title: string
        intro: string
        factions: {
            name: string
            content: string
        }[]
    }
    whatYouHear: {
        title: string
        subtitle: string
        rumors: string[]
    }
}

export const COSMIC_OVERVIEW_DATA: CosmicOverviewData = {
    bookTitle: 'Book Three: The Living Mirror Of Heaven',
    chapterNum: 'CHAPTER TWELVE',
    chapterTitle: 'COSMIC OVERVIEW',
    introTitle: 'YOU ARE THE OCCULT UNDERGROUND.',
    introParagraphs: [
        "Above the streets with secret names, enveloping the world of our desires, there is the living mirror of heaven: the Statosphere. That's not the stratosphere, as in the layer of atmosphere that surrounds the planet. It's the Statosphere, a realm where statistics have personalities. It is the greatest secret of the occult underground, known only to a few. You are one of these few, one of the lords of the occult underground. And this is the truth: the Statosphere is where the archetypes live.",
        'Archetypes are not merely a concept given magickal power by the unconscious will of six billion minds. They are living beings. They are omniscient but not omnipotent. They are the gods we made.',
        'Each archetype was once a human being. Such a person so embodied a nascent archetype of the collective unconscious there was no place to go but up. This is ascension, the moment when a human ceases to exist in any form but the Statospheric and joins the invisible clergy. Ascension strips away human complexities and leaves them as pure incarnations of their archetypes.',
        'An archetype cannot force a human into taking action. But it can shift the odds of something spontaneously happening, a momentary incident that changes a human\'s mind about what to do next. Our decisions are the product of moments, slices of perception aggregating into the feeling of "the right thing to do." They manipulate us in these subtle ways, pushing their intrinsic agenda: the Warrior spurs conflict, the Pilgrim charges us with quests, and the Messenger spreads the news.',
        "But archetypes are not eternal. We created them, and just as we lifted them up to heaven we can drag them screaming back to earth. At any time, each archetype can have a single godwalker: the most powerful avatar of that particular archetype. Godwalkers tread a dangerous line, because while they are their archetype's most potent representative, they are also one step from ascending into their archetype's slot, sending the being who was the archetype back to earth to live again as a mortal.",
        "As human history marches on, the number of archetypes in the invisible clergy increases. And when their number reaches 333, the world ends. What happens next is anyone's guess. Some think the entire cosmos restarts from the big bang. Others believe that history continues, but that the world spontaneously and retroactively rewrites itself. One thing is sure: whatever form the new world takes, it is the ascended archetypes who bring it into being and define its nature.",
        'The end result is clear. We live in the world that we deserve. Our collective minds force select humans to ascend as archetypes, and the archetypes we ascend create the next world. This place we know now, the earth of the twenty-first century, was set in motion by the humans of the last world.',
        'This, then, is the great secret of the occult underground. The ultimate prize is ascension. Embody an archetype, become a godwalker, ascend into the Statosphere, and you shape the next world. Ally with an archetype and gain its favor. Help an avatar ascend and it is in your debt. Choose your candidate: the Warrior or the Mother? The Savage or the Pilgrim? Throw down the archetypes you oppose, cut down the foes of the archetypes you support, and your every action shapes the next world. Be a god. Aid a god. Fight a god. Kill a god. Look down from the living mirror of heaven, peer into the world of our desires, walk the streets with secret names. The lords of the occult underground can do anything.',
        'But always remember: when this many people are hungry for power, you better be the one with the fork.',
    ],
    witnesses: [
        {
            title: 'WITNESS: JUAN THE INFINITE, OBSERVER',
            paragraphs: [
                'I remember telling Adolf that nothing good would come of the putsch. But I had no idea how bad things would really get, nor how mad he truly was.',
                'I remember the fear and the incredulity in Belgium, in 1914, when the unthinkable German invasion became the unstoppable German invasion. I was in Liege and I saw those diabolical cannons, visible a mile off, crawling up like slugs to spray death and madness at the fortresses.',
                'I remember before that, 1870, when the Germans took Alsace. Before that, when the Crusaders took Jerusalem. Before that, when the Saracens destroyed the library at Alexandria.',
                "But there are holes, too many holes, in my recollections. I do not remember my childhood. I do not remember who taught me to fence, or who gave me the lash scars that mar my back to this day. I do not know when I learned medicine--from the tools that feel comfortable in my hands, I would guess it was around the time of the American Civil War, but I don't know for sure. I've lost a great deal.",
                "I remember scraps. A woman with blonde hair, very heavy. I loved her, I think. Or maybe I just wanted to. A man with one brown eye and one blue--I saw him in Constantinople, and then again a hundred years later, during the Hundred Years' War. He had not aged a day, and he was still terrible, still doing terrible things. I remember being bound and suffering in the hold of a ship, somewhere, and a voice speaking Greek and telling me to have no fear.",
                'By 1950, I was a laudanum addict. By 1967, I was a heroin addict. By 1971, I was a methadone addict. I have been clean and sober for twenty-one years, eighty-one days and four hours.',
                "Somewhere, somehow, some time centuries ago I did something or something was done to me, and I became exempt from age. I can still be injured and I still get sick, but the bubonic plague didn't kill me and the Spanish Flu didn't kill me and typhus didn't kill me. I lost half my left foot to frostbite in 1934. My newest prosthesis for that injury was made in 1997. It's very nice.",
                "I vaguely remember hiding treasures--I know I buried a sack of forty-one gold krugerrands in the year 1911, but I can't remember where. Somewhere in Siam, I think, or Hawaii. It was tropical... and in 1955 I buried a sealed coffee can stuffed with fifty-dollar bills. It was somewhere rocky and arid and cold. But I don't know where.",
                "I can shoot and fight and heal the sick. I can tame horses and read Latin and calculate differential equations. Any number of times I've uncovered previously forgotten skills that just presented themselves in time of need--perhaps I can pilot a biplane, distill fine whiskey, or tell the gender of baby chickens with a glance. Perhaps not.",
                "Currently I'm working as a clerk in a video store in Tempe, Arizona. It seems as good a way as any to keep current.",
            ],
        },
        {
            title: 'WITNESS: MINNIE PALOMAR, BANK ROBBER',
            paragraphs: [
                "The plan is complicated, but sound. There's not a lot of room for error. But we aren't exactly error-prone people.",
                'Last night, we tested the binding, and it worked. Symbolically, each one of us can now pass for Christopher, which makes the whole plan possible. Previously, only Christopher could go into the 3:33 door. Now, any one of us can.',
                'Ricketyland is just like Chris described it--sickly green sky, like when you\'ve taken foxglove. Those horrible clouds. No real ground, just layer upon layer of dusty, piled up wooden scaffolds, uneven and unsteady and termite-gnawed, planted in some unknowable soil a hundred feet below--or a hundred miles, who knows? We didn\'t see any of the sailing buildings Christopher described, thank goodness. Might have got a glimpse of one of his "grimscythes," flying along off in the distance.',
                "We can leave Ricketyland into the bank any time, if someone on the inside invites us. That's not a problem--Emily is so plain, so unfamous, that cameras won't even register her. She's made it an Art. She can bring us in at 2:40, right after the first guard pass. That leaves us 53 minutes to bypass the alarm, core the outer shell, blow the inner shell, and get into the vault. Bruce swears he can do it. Ricketyland can only be entered at 3:33 in the morning, and only through a wooden door, so we really have 48 minutes to get into the vault, get the jewels and the Tepes Golden Cup, then get to Brinckman's office--the closest wooden door to the vault, it's two stories up, and we'll need the full sixty seconds to get all five of us through the door to safety. Then we just wait 24 hours in Ricketyland until 3:33 Wednesday, when we can freely escape into the bus station door.",
                "Piece of cake. As long as we can avoid the grimscythes. And the cops. And as long as the New Inquisition team doesn't get there first.",
                'Or at the same time.',
            ],
        },
        {
            title: 'WITNESS: JAMES K. MCGOWAN IV, MOVER AND SHAKER',
            paragraphs: [
                '"Make no little plans; they have no magic to stir men\'s blood, and probably themselves will not be realized. Make big plans; aim high in hope and work, remembering that a noble, logical diagram, once recorded, will never die, but long after we are gone will be a living thing, asserting itself with ever growing insistence. Remember that our sons and grandsons are going to do things that would stagger us."',
                'The Chicago architect Daniel Burnham said that, and you can look in ten books and find ten theories about where, or even whether, he said it first. But I know. Because he said it to us first, to our great-grandfathers a century and more ago, and we listened to him. We made our big Plan then, to raise up Chicago as the Shining City on the Hill, the New Jerusalem, the Axis Mundi, the center of the world.',
                "The 1893 World's Fair made us the White City, although we had to hijack Noah's Ark and the Wheel of Fortune to do it. Look it up, if you can find the books. L. Frank Baum made us the Emerald City, writing his thaumaturgical prose in the Cliff Dwellers' abode above Michigan Avenue, along the ley line that we later paved into Route 66 in 1926. Don't ask how we became a Red City unless you've got a strong stomach; but I can tell you that nobody yet has guessed what the Saint Valentine's Day Massacre really was--and that there's a reason Chicago became the slaughterhouse to the world.",
                "Oh, you're curious, now? You want to know the reason that Burnham had to be buried on an island in the middle of tamed water, and why Frank Lloyd Wright was followed by fire his entire life, and what exactly happened to the El train that used to carry bodies to the funeral homes running widdershins around the Loop after midnight.",
                "Well, then you'll have to join us to find out, and do your part for the Plan, for that noble, logical diagram that has become a living thing, indeed.",
                "Oh, you're curious about the occult underground? Freaks and losers, all of them, fighting over a sniff of Joey Ramone's airplane glue and living off food stamps. You're better than those headcases; that's why I'm talking to you instead of them.",
                'Worried about the New Inquisition? Listen, some billionaire getting his knickers in a twist because he can\'t get his cosmic pecker up does not constitute a threat. Not to us. Sure, his raincoat muscle are badasses--but nobody busts a freak\'s skull like our very own Chicago Police Department. And I do mean "our very own."',
                "No, we've got real enemies. Whole cities' worth. Los Angeles still has the other end of our ley line, after all, and they stole the Oneiros when they stole Chaplin's studio. London still won't admit that it's broken, and it's got so much leftover juice that even those doddering, inbred Freemason thumbsuckers in the Brotherhood of Magog can still put the whammy on us. And now Kuala fucking Lumpur, for God's sake, thinks it can assume our Dark Tower! Plus, I think Cain's father is on the warpath again.",
                "Oh, that's right, you haven't met our secret weapon, have you? I'll try and introduce you after your initiation. Cain built the first city, you know; it's right there in the Bible. And he's kept trying to get it perfect again ever since, which is what brought him to Chicago in 1871. Burnham talked with angels, which led him to Cain, and they came up with the Plan together. And now, just like Burnham said, it's a living thing, asserting itself with ever-growing insistence.",
                'Join us. Together, we will do things that will stagger you.',
            ],
        },
    ],
    whatYouKnowIntro:
        'Hardly anyone knows the truth about the way the cosmos works. You do. You know that all of reality is but the friction generated from the interaction of three cosmic concepts: matter, entropy, and order.',
    concepts: [
        {
            title: 'MATTER',
            content: [
                "This is what we're made of. Everything that exists is a form of matter. Rocks, trees, atoms, energy, popcorn, you name it. It's us. The problem with matter is it's inherently in conflict. It tends to move towards entropy but desires to move towards order. This conflict makes everything happen.",
            ],
        },
        {
            title: 'ENTROPY',
            content: [
                'Entropy is the tendency of matter to move towards a chaotic state. Entropy is responsible for the slow collapse of the cosmos in the aftermath of the big bang. Entropy functions at the most fundamental levels of physics, slowly breaking down systems into chaos.',
                "Entropy has had a great effect on humans. We can thank entropy for cancer and Alzheimer's disease, as well as for humanity's destructive urges and inability to realize the promise of systemic concepts such as social harmony and tolerance.",
                'Entropy is not a bad guy in a black cloak cackling over a crystal ball. It is a primal force of the cosmos, always in motion but utterly lacking in consciousness. Still, when things suck you know what to blame.',
            ],
        },
        {
            title: 'ORDER',
            content: [
                'Order is the natural desire of matter to move towards a systemic state. Order is responsible for the formation of galaxies, solar systems, planets, life, consciousness, and societies. Order functions at the most fundamental levels of physics, doing its best to organize matter into productive, efficient systems that grow and propagate.',
                'Order has had a great effect on humans. We can thank order for our bodies and how well they function under most circumstances, as well as for civilization, love, creativity, and all the other positive, unifying things we spend our time with.',
                'Order is not a saintly guy with a flowing beard and a white robe peering down us from heaven. It is a primal force of the cosmos, always in motion but utterly lacking in consciousness. Still, when everything comes together just right you know what to thank.',
            ],
        },
    ],
    conflict: {
        title: 'THE CONFLICT',
        content: [
            'Matter aspires towards order, but surrenders to chaos. The great test of the cosmos is which one matter ultimately embraces. If it embraces entropy, the cosmos ceases to exist. If it embraces order, the cosmos is eternal.',
            "This conflict is with you every moment of every day. Your body's cellular awareness of the entropic and systemic forces struggling on the atomic level filters up slowly through the central nervous system, affecting the way you think and act. Millions of years of evolution have made this awareness a part of every living thing. It is why we all have both chaotic and systemic tendencies built into our brains. Order builds societies; entropy brings war. Order sends you out in search of friends and lovers; entropy encourages you to betray them. Order puts you in stylish clothes; entropy makes you fall in a mud puddle. We are who we are because of this primal conflict, and yet we are also a part of that conflict. In the end, we are the ones who resolve it.",
        ],
    },
    cosmos: {
        title: 'THE COSMOS',
        content: [
            "We live in a humanocentric cosmos. We're all there is. The cosmos exists for us, the teeming masses of planet Earth, and we exist for the cosmos. There is no other life anywhere else in the entire universe unless the collective desires of the last world willed it into being this time around. It's all about us. We get the credit and the blame for the whole ball of wax.",
            'The cosmos is the embodiment of karmic reincarnation: we get the reality we deserve. The way we shape the next incarnation of the cosmos is by ascending humans into the archetypes of the invisible clergy. In turn, they build the next cosmos according to their varied agendas. It is the ultimate representative democracy.',
            "At the start of a cosmic incarnation, the clergy is empty. There are no archetypes. The previous world's archetypes expend themselves to make the new world in their image, but they do not migrate to the new reality.",
            'Soon life appears. Humans multiply and build societies. The early archetypes ascend quickly: the Mother, the Warrior.',
            'The way the new world grows depends on what principles the last clergy instilled in it. One incarnation might be more warlike, while another has a marked tendency for introspection.',
            'Free will is paramount. Even in a negative incarnation, enough people can make positive decisions to tilt the balance of power in the clergy. The next world then reflects their desires.',
        ],
    },
    firstAndLastMan: {
        title: 'THE FIRST AND LAST MAN',
        content: [
            'In the beginning there was the first human. Dukes call him the Comte de Saint-Germain, the legendary immortal of Enlightenment Europe, and they only know him as yet another rumor. Lords call him the First and Last Man, lest he hear his name invoked and grow curious.',
            "He has walked the earth since he rose from the clay, watching the progress of our world. He can appear in any guise, at any level of power he finds interesting. Sometimes he is an omniscient meddler, interceding moment to moment in the affairs of varied humans. Other times he is a bumbling hayseed, ignorant of anything he hasn't seen on television. At all times he is exactly what he wants to be.",
            'Germain serves as the cosmic clock-winder. He keeps things ticking. Human interactions with the cosmos tend to be messy, and reality is a fragile thing. Saint-Germain patches the holes, tends the wounds, smoothes out the bumps.',
            "Sometimes he gets you to do it for him. Saint-Germain finds it more interesting to get humans to do his work because, well, he's done it himself a million times. But watching humans bound and rebound is always more interesting, if rather less efficient.",
            'Germain has no known agenda besides ensuring that the world continues making progress towards transcendence--the point when the invisible clergy consists of 332 archetypes and Saint-Germain himself ascends as the 333rd. Then the clergy reincarnates as the raw matter of the next world, which shapes itself according to their desires, and Saint-Germain appears once more as the first human.',
            'Some reports paint Saint-Germain as a cruel tyrant, dispensing rough justice to the guilty and the innocent as suits his whim. To others he has appeared as a kindly guardian, providing a gentle nudge towards success. Most never recognize him at all.',
        ],
    },
    struggle: {
        title: 'THE STRUGGLE',
        content: [
            'The archetypes are simultaneously the gods, the weapons the gods fight with, and the battlefield the gods fight on. Humans join the battle every day. We use the archetypes and they use us. The primal concepts of human nature shove and jostle to make their agendas strong. Some exist in harmony, while others are in direct opposition. The alliances and oppositions ebb and flow from moment to moment. There are no grudges, only principles.',
            'Sometimes an archetype leaves the clergy. This happens either because the archetype has lost its relevance to humanity, or because a human replaces it, ascending in the form of a new and more widespread interpretation. This is extremely rare, of course--members of the clergy protect themselves--but the rise of global communications and the rapid transmission of new cultural ideas may be a threat even they cannot completely check.',
            'Dethroned archetypes return to Earth as mortal humans. They are conscious of their status as ex-archetypes, but have only fragmentary memories of their experiences in the clergy. They are also diametrically opposed to their former agenda, a sort of anti-archetype whose greatest goal is the refutation of what they once utterly embodied.',
        ],
    },
    afterlife: {
        title: 'THE AFTERLIFE',
        content: [
            "The lords of the occult underground are just as conflicted on this subject as the dukes are. Your colleagues generally accept that there is a human soul with some sort of existence or role to play after the death of the body. But that's about all they agree on.",
            'However, you do know the secret of demons. Demons are the opposite of archetypes. Instead of the ascended form of an agenda of the mass consciousness, they are the descended form of an agenda of an individual human being.',
            'When some people die, their obsession has such a grip on them that they cannot let go. Their personality is soured and condensed so it only serves to reinforce the obsession. They have the vestiges of their human memories, but all they care about is pursuing their obsession. And the only way they can do so is to possess a living human, using his or her body to gratify their immortal need. Even those whose obsessions were altruistic are refined into a pure, overwhelming desire to walk the earth again and pursue that obsession. To make it happen, they possess, kill, and destroy, if just to sing the most beautiful music in the world.',
            'Not many people are so bound by their obsessions as to become demons when they die. The dirty secret of the occult underground is that adepts are far more likely to become demons than anyone else, if they die when they are still pursuing their magick. The obsession-wracked afterlife of demons teems with the screaming souls of those who forced their view of magick on the cosmos.',
            'Of course, this makes for powerful demons--many of them can work magick if they get a body to do it through. Do not call up that which you cannot put down.',
            'Demons have a few words to say about the afterlife, and many of them are even consistent. Summoned demons speak of "the veil," a barrier they cannot across. Perhaps the souls of the contented dead lie beyond it, and only the demons are trapped on this side of the veil. They reveal little more, however, and grow agitated when questioned persistently on the subject of life after death. Some speak fearfully of "the others" or "the cruel ones," implying that making too many revelations about the afterlife brings swift punishment for the loose-lipped demon. But who can trust what a demon says?',
        ],
    },
    controversy: {
        title: 'THE CONTROVERSY',
        questions: [
            {
                question: 'What is a cosmic incarnation?',
                answer: 'Many believe this literally means the destruction of the cosmos followed by a new Big Bang, and on and on until humans evolve again. Others maintain that reality spontaneously rewrites itself to the new incarnation in the space of a moment, with all of history revised completely to match the way things have just become. A few believe the cosmos does not end but instead buds off a new cosmos, and so every cosmos that has ever been exists simultaneously.',
            },
            {
                question: 'Who is Saint-Germain?',
                answer: "Perhaps he is simply the first true human, and therefore assumes a host of symbolic responsibilities. He could be the only true god, the deity who created this cyclical cosmos and who tends to this day. He might even be the host to every archetype who ever existed in every incarnation, the walking prison that holds everything we've ever been.",
            },
            {
                question: 'Who are the Cruel Ones?',
                answer: 'Demons speak of them in terror. They may be some higher order of being that we know nothing about. They could even be the archetypes of the last universe, press-ganged into service as cosmic prison guards.',
            },
            {
                question: 'Why does the House of Renunciation exist?',
                answer: 'Is its sole purpose to rewire rejected archetypes, with the reversal of its mortal victims a mere side effect? Is it an invention of the last invisible clergy, a feature of the universe like gravity and measles, placed for some inscrutable reason? Or is it as fundamental as the clergy themselves, a cosmic release valve that vents excess philosophical energy, with the reversal of beliefs either the byproduct or the direct result of its discharge?',
            },
            {
                question: 'What causes Otherspaces?',
                answer: "It's an observed fact that there are rare areas where people can pass into realities in which different rules apply. Are these Otherspaces the creations of some long-lost adepts? Are they the still-twitching corpses of dead universes? Or are they simply features of the cosmos, like the House of Renunciation without the renunciation?",
            },
        ],
    },
    occultUnderground: {
        title: 'THE OCCULT UNDERGROUND',
        intro: "You know far more about the occult underground than most of the dukes do. You know many of the other lords by name and reputation, even if you haven't met them. The downside is they know you, too. Here's the skinny the dukes don't know.",
        factions: [
            {
                name: 'THE SLEEPERS',
                content:
                    "You know the Sleepers are just as scary as everyone says. They got their start in 1600s England, putting a damper on the witch-hunt hysteria of the day, and they've never given up. Today they're based in England and Europe, and you believe they're even operating in China. Their operations in America have been somewhat limited, though it's true they did something heavy to New York City in the 1950s so it wouldn't become a magickal powerhouse. One useful thing you know about the Sleepers is how to contact them. You've got a phone number you can call if it's important, or if they're after you and you want to cut a deal. If you know something's going down you'd like to put a stop to, it may be worth dropping a dime to get them involved. Of course, snitches get stitches.",
            },
            {
                name: 'THE NEW INQUISITION',
                content:
                    "The founder of the hard-hitting New Inquisition is Alex Abel. That's right. The billionaire. That guy who made the cover of Time magazine in the late 1980s, when he emerged as the black Gordon Gecko. Word is Abel almost ascended to the clergy once, but something went wrong. He's out to make the world a better place, and he's willing to do anything--anything--to ensure his idea of what \"a better place\" means is the one that wins. No one knows for sure how many agents he has on his payroll, but since he has enough wealth to buy several small countries, it's a safe bet the answer is \"as many as he wants.\" A ruthless billionaire bent for magick with an ends-justify-the-means mentality could save the world, or ruin it. If you're going to cross this guy, you'd better do it from an orbiting nuclear missile platform. His right-hand man is a serious hardcase known as Eponymous. When Abel says jump, Eponymous throws you off a building.",
            },
            {
                name: 'MAK ATTAX',
                content:
                    "The burger-flippers in Mak Attax went from zeroes to heroes when they saved the world's bacon at Y2K. They got hold of the Ritual of Light, an old bit of magick nobody took very seriously, and they somehow managed to cast it on the entire freaking planet all at once. That's why Y2K was fireworks and parties instead of meltdown and chaos. Nobody knows just how bad things might have been if it hadn't been for the Maks, and they're not making an issue of it. They're still the easiest cabal to infiltrate, but now that they've had a taste of the big leagues they're never going back to Mudville. These guys are clued-in enough to be useful but still idealistic enough to be vulnerable. They're tools, in more ways than one. Use them wisely.",
            },
            {
                name: 'THE SECT OF THE NAKED GODDESS',
                content:
                    "The \"Sect\" in the Sect of the Naked Goddess means the cabal splintered off from a larger one. That's exactly what happened when Daphnee Lee, a nobody videographer for porn flicks, witnessed the ascension of the Naked Goddess firsthand and took her message to the Cult of the Goddess. The videotape she brought them was a powerful piece of evidence that an entirely new goddess had arrived for a new age, but the traditionalists saw this as both profane and heretical. Within a few months, Daphnee and a few followers left the Cult and formed their own cabal. Traditionally the Cult stayed clear of the occult underground, pursuing their mystic vision of the Goddess and the power of pure femininity in metaphysical seclusion. But the heresy of Daphnee Lee has riven the Cult, and its more militant adherents are angry--Hell hath no fury and you know the rest. As Lee's Sect gains power and followers in the occult underground, they may become a nexus for conflict. Even the Sect's own ideology is in transition, with some members identifying themselves as Affinites. Whether this portends another schism or just the next stage in the development of this nascent faith remains to be seen. But these things are certain: the Naked Goddess videotape is for real, somebody stole it a few years ago, and copies of it have magickal powers of their own.",
            },
            {
                name: 'ORDER OF SAINT CECIL',
                content:
                    "Nobody talks about the Order of Saint Cecil and they want to keep it that way. Word is they report to the Vatican and they fight magick in all its forms. Some lords believe the Order of Saint Cecil is responsible for much of what dukes say the Sleepers do. The Order hits someone, the Sleepers get the credit, and they're both happy. But nobody knows. They may even be a myth.",
            },
            {
                name: 'AGENTS OF RENUNCIATION',
                content:
                    'Dukes know about the Agents of Renunciation, who can mess with your identity. You know that the agents all serve the House of Renunciation, a magickal Otherspace with the power to invert your obsession. If you enter as a warrior, you emerge as a pacifist. The House is composed of numerous Rooms, each of which carries out a specialized inversion with its own agents. Thus the Room of Ignorance destroys faith in technology and replaces it with primeval savagery, while the Room of Rusted Things substitutes fiery passion for banal apathy. There is no consistent agenda to the House itself, and its Rooms often contradict each other. Battles between their agents are the stuff of legend. When an archetype is overthrown, it is the House of Renunciation that inverts his or her agenda.',
            },
            {
                name: 'TRUE ORDER OF SAINT-GERMAIN',
                content:
                    "From 1978 to 2000, a global cabal of violent millennialist psychos known as the True Order of Saint-Germain carried out a campaign of murder, arms dealing, and mystic mumbo-jumbo about ascended masters, and the whole time they kept expecting the world to end. In the mid-1990s they infiltrated the occult underground in search of knowledge and allies for the end times. By December of 1999 they had underground bunkers, weapons, food, and a plan to emerge from the wreckage of civilization to serve Saint-Germain in his brave new world. Then Y2K let them down. By the fall of 2000 their Miami front company, True Orders Enterprises, ceased operations and the entire cabal just dried up and blew away. Ex-members went to the media and told stories of strange magick, cruel murders, and even bioweapons research. In the aftermath of 9/11, the FBI's Miami office landed all over the remnants of the cabal, but found no trace of founder Randy Douglas, his close associates, or their money. Nobody knows what really happened to the TOSG, but dukes and lords alike are glad they're gone. If they're gone.",
            },
            {
                name: 'THE FREAK',
                content:
                    "The Freak has, against all odds and opposition, become godwalker of the Mystic Hermaphrodite. That puts it in tune with primal magick itself--and since it seems to be an Epidermomancer too, it's presumably buffed itself up beyond easy comprehension. Luckily it doesn't seem too interested in making friends, and its enemies are presumably all dead by now.",
            },
            {
                name: 'THE SEVEN INVISIBLE CHAIRS',
                content:
                    "The writing's on the wall for the Seven Invisible Chairs. They're still moving behind the scenes in Europe, using the proprietary rituals passed through their families to get rich, screw with the aristocracy, and fight Communism. But with motion detectors and infrared cameras, the invisibility shtick isn't so useful anymore. Their weapons salve is cool, but again, nothing to brag about in the age of laser surgery. Long distance communication was their trump card in the Renaissance but, in the cell phone age, it's not worth the trouble. Mostly though, their problem is the lack of enemies. They've succeeded too long, and they need to either find a new purpose or they'll start screwing one another. It's happened a million times.",
            },
            {
                name: 'ORDO CORPULENTUS',
                content:
                    "Now, Ordo Corpulentus is bad, bad news. Any postmodern school that gets off on cannibalism is scary right there, but mixing it with a doctrine of overt cultural imperialism is just freaking wrong. They're not hard to outrun, but they are hard to put down--especially right after taking communion.",
            },
            {
                name: 'VOUDOUN',
                content:
                    "The Voudoun of New Orleans is still just half-assed, haphazard Avatar mask-channeling in Mardi Gras drag, but years of experience has made it reliable enough that you don't want to set them straight. The mother lode in Haiti is more reliable, less friendly, and cares less about getting drunk and fucking and more about fighting for survival like a cornered rat. Plus, those boccors and houngans are mostly top-grade poisoners, too.",
            },
            {
                name: 'DAVENPORT, IOWA',
                content:
                    "Speaking of people who screw around with Avatars and the collective unconscious, stay away from Davenport, Iowa. The dukes there don't run everything--or necessarily much of anything--but nothing gets in the way when they cast people in one of their stories. The names and circumstances change, but Romeo and Juliet (or Ron and Julia, or Remy and Harriet) kill themselves for love every seven years there. You get Macbeth action too, as well as Anthony and Cleopatra--and you do not want to wind up as Rosencrantz or Guildenstern. Though even that is a better fate than playing the Earl of Gloucester.",
            },
            {
                name: 'BIR DIBIS',
                content:
                    "By the same token, stay away from Bir Dibis in Egypt. You probably weren't planning on visiting a well way out in the Sahara, even if it wasn't haunted by something ancient, evil, and capable of infecting anyone who drinks its water. Luckily it's not contagious any further than that, and infected people start bleeding through their fingernails if they smell crushed orange peel.",
            },
            {
                name: 'AUSTRALIA',
                content:
                    "Australia looks like a continent of magickal bumpkins, but that's just because its adepts do their dirty deeds in a series of eerie Otherspaces. Asking whether the aboriginal Dreamtime religion caused the Otherspaces, or whether the Otherspaces inspired the Dreamtime, is pretty much a chicken-and-egg dilemma. They're interesting to visit, but you wouldn't want to die there.",
            },
            {
                name: 'AL SAMAWAT AWAMID',
                content:
                    "Same goes for the cloudy domains of Al Samawat Awamid. If the Shi'ite fundamentalists--or the USAF--haven't killed them all by now, you might still run into an Amud above the Zagros, Elburz, and Makran ranges.",
            },
            {
                name: 'SAN FRANCISCO',
                content:
                    "San Francisco is just miserable. Used to be a great place, but then these two L.A. cabals blew into town: the Fellowship of Bad Traffic, who power up by pissing people off, and the Sternos, whose philosophical approach to the wider consciousness of magick is \"let's wreck everything!\" They put the boot in to a load of occultists with flowers in their hair--some of whom were nothing to sneer at--and now that they're done with that, they're falling on each other like bored toddlers on a rainy day. Half of each gang is dead, crazy, jailed, or maimed, and there's no end in sight.",
            },
            {
                name: 'DIRK ALLEN',
                content:
                    "Dirk Allen still hasn't managed to get killed yet, more's the shame. Ever notice how naive young men around him wind up dying? There's never a psychotic Brazilian cult around when you need one.",
            },
            {
                name: 'LES INFERNAUX',
                content:
                    "Les Infernaux are about as French as French's Yellow Mustard, but snicking about their pretensions won't help you if you wind up in one of the rings. They've been building that fucking nightmare pit in Sardinia since the Revolution--yeah, the French one--and word is they're done with the Wood of Suicides. At this rate, they'll have Satan chewing on Judas by 2010. Someone ought to do something, but who bells the cat?",
            },
        ],
    },
    whatYouHear: {
        title: 'WHAT YOU HEAR',
        subtitle: 'Here are lies, damned lies, and statistics.',
        rumors: [
            'There are whispers that leak through the cracks in human faith, and stories that trees tell when the sap rises and they teeter drunkenly in the forests. Nothing is true. Everything is permitted.',
            'Hobos and some homeless are disappearing near an old abandoned railroad yard. It lies near some mountains and is supposed to serve as a gateway to the Big Rock Candy Mountain. This only is supposed to happen once in a blue moon though. Literally.',
            'There is a .45 caliber pistol floating around the underground. Anyone who has it becomes the host to the spirit inside. The spirit is the actual form that the Sleepers travel in. It passes from body to body hunting the over-obvious mages.',
            "There's a new duke on the scene who claims to be channeling The Guy With Pencils Stuck In His Eyes. He can see just fine, though; nobody really believes him, but nobody wants to mess with him either--just in case.",
            'Rolling a dollar bill into a pellet and swallowing it with a mouthful of New Coke protects you against Plutomancer spells until the next time you handle money.',
            'Cutting off the head of a living being and writing the name of someone who knows one of your secrets on its tongue makes that person forget the secret for as long as the head remains in your possession.',
            'The invisible clergy are building a cathedral of glass on the surface of the moon. You can see it in some of the pictures taken by the astronauts. When they complete the cathedral, the world will end.',
            "The world ended on January 1st, 2000. We're living in hell.",
            "If you think you're about to get possessed by a demon, put your shoes on the wrong feet and walk around the outside of your house backwards three times every day at dawn for three days. Try to do it without looking behind you.",
            "17% of the population of North America isn't real.",
            'The current condition of the stock market is reflected in the general condition of a small pond just outside the town of Antioch, Sheridan County, Nebraska.',
            "There's a special poker school that plays in the exact centre of Central Park every night. It's made up of demons, but occasionally humans are offered the chance to take part. The stakes are memories: stake your bad, win some good.",
            'The Forbidden City in Beijing is symmetrical in layout, except for one small door, allegedly put in for the benefit of an elderly emperor. In fact, the "missing" door on the opposite side of the palace exists, and can be found with the proper ritual.',
            'The Titanic was deliberately sunk by someone who wished to complete his ascension as The Survivor. He later disappeared, but nobody knows for sure if he ascended or failed to survive his attempts.',
            "Che Guevara ascended as The People's Hero. Robin of Locksley was therefore ejected from the Invisible Clergy and is now oppressing tribes in Burma.",
            "A Dipsomancer dreamed up the entire town of Engerwood, Pennsylvania in 1953. He's the mayor there, and has a small imaginary family.",
            '47 dukes live in Grantham, Connecticut. I dunno, it could be something in the water. And I heard the Comte spends Christmas there.',
            'Every time a certain number of people die, one person figures out the meaning of life. This is the only way anyone can figure it out.',
            'Demons are really the spirits of stillborn babies desperately trying to experience a moment of the life they were denied.',
            "There's a glassblower in Xenia, Ohio who makes these globes, etching in the continents and whatnot. If you crack one with a silver hammer, it causes an earthquake right where you smacked it.",
            'The Post Office, the Visa Corporation, and the IMF, are corporate manifestations/avatars of Brahma, Vishnu, and Shiva.',
            "Thomas Edison's Necrophone--for speaking to the dead--never worked. However, he did develop the Neophone, for speaking to the unborn.",
            "In a little town in Alberta, there's a family in which no one has aged since the mother started sleeping 23 hours a day in 1981.",
            "Before 1945, there were people who could fly and walk through walls and all sorts of crazy shit, but when they dropped the A-Bomb on Nagasaki, the world was reborn. People couldn't remember anyone having those powers, and there was no record of them outside of comic books.",
            "The world has already ended. Magic only has begun to actually work 'cause reality is falling apart.",
            "Lovemaking is not the only way to create a human body, but it is the only way to create a human soul. All the people created through scientific means--artificial insemination, clones, in vitro fertilization, gamete intrafallopian transfer, intravaginal culture, uterine lavage embryo retrieval, intracytoplasmic sperm injection, and the rest--are born without souls, incapable of real empathy or emotion. If you watch the streets with aura sight, you'll see them--they're the blank people.",
            'The guy who tells you "the" is the magick word is full of crap. There is a magick word, but it\'s the first person singular. Avoiding the fifth letter and first two letters of "Mephistopheles"--that protects you. The driving force of magick is egotism. That\'s why adepts are such assholes. That\'s why Christianity and Buddhism teach selflessness and ego annihilation.',
            "Every act of heterosex releases a demon into the world to ruin it. Every act of homosex releases an angel to protect it. Every act of monosex releases a narcissistic and capricious spirit--they've fought the demons, but only for selfish reasons. We used to be able to reproduce without perverse heterosex, but the demons destroyed the cloning technology and we're just now recovering it. The demons have almost won--that's with our sexualized advertising and permissive culture. But with enough homosex we can defeat them. Just watch out for those treacherous bisexuals!",
            'There are 333 essential stories--333 routes from birth to death, 333 paths from the cradle to the grave. When an individual dies, it reinforces one of the stories--their personality melts down into pure narrative energy. The strongest stories, which have been lived most often, can now influence the living from beyond the grave. That\'s what "avatars" are doing. But this creates a feedback loop where certain stories get overplayed, cutting down the options for all of us and throwing the universe dangerously off kilter.',
            'There are uncountable ways to be wrong, and only 333 ways to be right.',
        ],
    },
}
