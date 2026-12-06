export interface CabalExample {
    name: string
    description: string
}

export interface CabalProfile {
    name: string
    description: string
    goals: string
    assets: string
    liabilities: string
    examples: CabalExample[]
}

export interface GlobalCampaignData {
    chapter: string
    title: string
    intro: string
    creatingCabal: string
    cabals: CabalProfile[]
}

export const GLOBAL_CAMPAIGN: GlobalCampaignData = {
    chapter: 'CHAPTER EIGHT',
    title: 'GLOBAL CAMPAIGN',
    intro: "In a global campaign, you are an obsessed member of an obsessive subculture: the occult underground. Sure, you've got your trigger event--see p. 26 if you don't--but you're in deeper than that. You've popped your magick quarter in the clue dispenser and you know symbolism from shinola. You know at least a little about rituals, adepts, and avatars. Maybe you sling mojo yourself. You also know that while there are lone-wolf operators out there--your crowd calls them dukes--the smart play is not to go it alone. Dukes are dukes because they're bent that way, because they're strong enough or weird enough or smelly enough that they don't play well with others. Chances are excellent you aren't a duke, that instead you've hooked up with a few people you can trust--or whom you fear--and so you are part of a cabal.",
    creatingCabal:
        "Cabals come in several flavors. Your group and/or your GM decides what kind of cabal you're in. It could be a big existing cabal you've heard of, like those New Inquisition guys. It could be one that's new to you. It could even be one your group creates, right here right now. Here are a few specific cabals and general types of cabals to get you started.",
    cabals: [
        {
            name: 'THE NEW INQUISITION',
            description:
                "You work for the new-school strutting turks of the occult underground, a warped version of the French Foreign Legion. Sign the contract and they erase your life, solve your problems, and put your debts in the black. They don't hire just anybody: mobsters, spies, drug dealers, journalists, and of course the occasional adepts and avatars. Be one or be gone. The key to working for TNI is they've got something on you, something that keeps you loyal. It might be blackmail, or it might be lots of cash. Either way you're a disposable asset. But while you work for them, you've got the tools and the talent to carve out a life for yourself. The fact that they only hire badasses means you're a badass, and you're in badass company. That security helps you sleep at night.",
            goals: "Follow TNI's orders: investigate, infiltrate, disrupt, steal, even assassinate. Do a good job. Move up through the ranks--you start at level D, you aspire to level A--to gain more power and more responsibility. Use TNI as a cover to pursue your own goals. If you get their back, they'll get yours.",
            assets: 'Fat bank. Fast cars. Lots of guns. Muscle galore. Magick aplenty. The will to use these things in the service of a tough goal: make the world a better place by any means necessary.',
            liabilities:
                "You're a target. There are dukes and cabals out there--lots of them--who hate and fear TNI, and who think they could make a rep for themselves by whacking a TNI agent like you. Your orders often entail inflicting violence and misery, even when it seems wrong. Your bosses only tell you what you need to know--and most of the time, they don't even know that.",
            examples: [
                {
                    name: 'Hit Squad',
                    description:
                        "Assassins and enforcers. You don't need magick to do what you do. You just need someone to hit.",
                },
                {
                    name: 'Snoops',
                    description:
                        'Investigate and infiltrate. You get the straight dope nobody wants you to have, and use it in ways nobody expects.',
                },
                {
                    name: 'Freak Scene',
                    description:
                        'Mojo all the way. Magick is your drug, and your job is to get high. Find it, make sense of it, and bring it back home to TNI.',
                },
                {
                    name: 'General Interest',
                    description:
                        "One of each. You're the first team to react to a situation, because it's your job to figure out what's going on.",
                },
            ],
        },
        {
            name: 'THE SLEEPERS',
            description:
                "Someone's gotta keep the punks in line. Sure, the Sleepers are the bogeymen of the occult underground, the guys who put paid to dukes and cabals that lose perspective and make too much of a racket. They keep the heat off, they distract reporters, they cover up the truth. Often as not, they kill people. But the good news is when you're a Sleeper, the people you tangle with almost always deserve it. And for the ones who don't deserve it, you have license to find other ways to resolve the situation than just snuffing them out. You're the cops of the occult underground, only it isn't justice you're after. It's quiet, pure and simple.",
            goals: 'Pursue the Sleeper agenda of keeping the tiger of public awareness fast asleep. Watch the occult underground for people who are too sloppy, too obvious, too quick to sling mojo right in front of everybody. Deal out punishments and resolutions as you see fit. Keep the peace. Most importantly, preserve the mystique that makes the Sleepers what they are: rumors are enough to handle the jobs too small for you to bother with.',
            assets: "Not as well-off as TNI, but they still have far more resources than most of the penny-ante cabals out there. They know more about magick than TNI. They're good at what they do. They don't have any agenda except keeping things cool, so you are a lot freer to pursue your own goals.",
            liabilities:
                "Killing, and lots of it, and few are cut-and-dried snuff jobs. When a Sleeper op goes terminal, you're probably facing some of the wickedest adepts and most demented avatars around. It's incredibly dangerous work. When the chips are down the Sleeper attitude tends to be, 'Once you eat the corn dog, you throw away the stick.' You might be the stick.",
            examples: [
                {
                    name: 'Midnight Court',
                    description:
                        "Your cell operates under deep cover within a particular large city, maybe even regionally. As your cover cabal, you're known and trusted in local adept and avatar circles, and you abuse that trust to keep both groups safely concealed. Like wolves, you improve the herd by thinning its ranks. Unlike wolves, you often have to face the toughest, not the weakest. And you can't afford to let even one survive if there's a chance he'll blow your cover.",
                },
                {
                    name: 'Sleepwalkers',
                    description:
                        "You never identify yourselves as Sleepers, and you rarely get your hands wet personally. Instead, you and your pals investigate possible unnatural outbreaks, making sure that swamp gas and mass hysteria are responsible, instead of some powermad cockhead. You deal with a lot of crazies and a lot of hoaxes, but sometimes you find stuff that's just raw wrongness with no adept to warn or blame. Shut it down and cover it up.",
                },
                {
                    name: 'The Brute Squad',
                    description:
                        "You are actors in a theater of terror. Your job is to give elaborate, memorable performances. Or, as your audiences would call them, 'Warnings from the Sleepers.' Rather than just outright kill people, your job is to create the appearance that the Sleepers are like Santa--they see you when you're sleeping, they know if you've been bad or good--only the lumps they give are on your head, not in your stocking.",
                },
                {
                    name: 'Wandering Monsters',
                    description:
                        'You get names, information, addresses of individuals. Then you kill them. You travel light and you face the worst and most dangerous weirdos real magick has to offer, all in the name of protecting the mundanes from the hardcases (and vice versa). You bring nothing but violence, and you leave nothing but bloodstains and bad memories.',
                },
            ],
        },
        {
            name: 'THE SECT OF THE NAKED GODDESS',
            description:
                'The concept of the Naked Goddess is as old as humanity itself, but finally she has left the realm of mythology and become a living deity--and it happened on videotape. An actress making a porn film ascended as the Goddess, and nothing in the occult underground has been the same since. You are a follower of this new embodiment of the affinity principle, the Naked Goddess, and this connects you to the very fabric of reality. You can feel her, moving all over you like a lover, and you have never felt this way before about any person, let alone an idea, and you must share this with the world. But the world is not ready, and the occult underground has definite opinions about your agenda. The Naked Goddess has a temper--fury as well as compassion--and you must wield both with Her savage wisdom.',
            goals: 'Serve the Naked Goddess. Strengthen the Sect. Convert the faithless. Punish the heretics. Bring Her truth to the world. Dwell in the metaphysical temple of Affinity, where desire and synchronicity become one blazing truth. Beware the old Cult of the Goddess, for they would deny Her divinity.',
            assets: "The fervor of pure faith. A group of committed, intimate believers who trust and defend each other. The power of Her magick. The knowledge that you're right.",
            liabilities:
                "Nearly everyone in the occult underground and in the mundane world thinks you're batshit crazy. Your agenda of bringing Her power to the world has gotten you in deadly trouble with the Sleepers before and certainly will again.",
            examples: [
                {
                    name: 'The Emissaries',
                    description:
                        "Your cabal has been dispatched to a new city to set up shop. Find a place to meet and sanctify it. Recruit new followers. Learn about the local underground and how to operate within it. Channel information back to the Sect and carry out assignments. Create glorious moments of affinity in public that don't betray your magickal nature: public art, culture jamming, performance, illegal hijinks. Sniff out the Sleepers in your area and be ready to take them down if you have to.",
                },
                {
                    name: 'The Acolytes',
                    description:
                        "You work directly for the Imperatrix of the Sect. Your job is to build the body of knowledge about the Naked Goddess's mortal life, to search for Her hidden lessons, to find those who knew Her and learn from them. Mysterious forces are out to eradicate Her existence from the minds of humanity; uncover and destroy them.",
                },
                {
                    name: 'The New Sect',
                    description:
                        "The Sect has gone astray, just as the Cult did. You have seen the true vision of the Goddess, and she's not some trumped-up floozy. Roll your own dogma. Pursue your own agenda. When the time comes, take down the old Sect and the old Cult in the cleansing fire of Her brightness.",
                },
            ],
        },
        {
            name: 'MAK ATTAX',
            description:
                "The world's most widespread fast-food restaurant has been infiltrated. A group of adepts, avatars, and other associated underdwellers has glommed onto the idea that a new Golden Age of magick is long overdue--and that it's fated to be born under the sign of the Golden Arches. Connected internationally by the Internet, Mak Attax is a global, largely anonymous society of occult fast-food workers. There's no real command structure. Since everyone's a volunteer, it's not easy to boss people around. There's no central resources, no training regimen, no consensus about what the 'magickal renaissance' should be like or even what it is.",
            goals: "The Maks' goal is so nebulous--'Usher In a New Age of Magickal Acceptance'--that it's nearly meaningless. Some of them want a new caste system with adepts on top and the people who used to bully adepts when said adepts were in grade school sweeping out the gutters. Some want an age of peace and equality and spiritual enlightenment and free sex for all. Some just want to be able to pursue their arcane interests openly. Everyone's working towards a different revolution, but one idea has become the Attaxers' general operating mode: they gain magick charges and then dump them on unsuspecting burger customers. This does, of course, produce many unpredictable and unintended effects.",
            assets: "There are over 400 Maks worldwide, making them the largest clued-in mystic cabal in the world. (If you use 'clued-in' to mean 'a significant number of them know enough to cast spells or use avatar channels.') They've got manpower. They've got a well-developed communication network. And their purpose is nebulous enough to include a wide variety of people, which means they have a slew of magick schools, avatars, and other skills they can call upon.",
            liabilities:
                "They're slightly easier to infiltrate than the Boy Scouts. Their excellent communication infrastructure delivers 10% truth and 90% hogwash. And while everyone agrees on the nebulous big stuff, nobody agrees on anything short term or practical.",
            examples: [
                {
                    name: 'Hamburger Helpers',
                    description:
                        "Sure, a 'magickal renaissance' sounds sweet and all, but the franchise where y'all work has more pressing concerns. There are bullet dents in the dumpster. There are prominent 'No Loitering' signs to deter the homeless and the drug dealers. As for the clientele, well, if hope was currency they'd have just about enough to super-size their fries. Before you change the world, you want to tidy up the corner where you are. The revolution begins with the smelly homeless guy at table three. Make a difference.",
                },
                {
                    name: 'Political Animals',
                    description:
                        "You're a small magick cabal (see next section) that also happens to be hooked up with Mak Attax. Maybe you put Attaxer goals ahead of your small group's concerns. Maybe you're a small constituency that's using Mak Attax's numbers for leverage and camouflage. In any event, you're a group within the group. You've got more direction than Mak Attax as a whole, but by the same token you have enemies within it as well as without.",
                },
                {
                    name: 'The Wherehouse',
                    description:
                        "You work in a warehouse that stores bales of bags, crates of cups, and pallets of placemats: all the napkins and cup lids and straws that the world's biggest restaurant chain needs to keep serving billions and billions. You're also Attaxers, dropping magickal charges onto french-fry bags and burger wrappers to slide them into the general public. Only something went very weird. Your warehouse has developed extra doors and shadowy staircases that lead to ... somewhere else. Somewhere wonderful. Somewhere dangerous. Somewhere you have to keep safe--and somewhere you have to keep secret.",
                },
            ],
        },
        {
            name: 'MAGICK CABAL',
            description:
                "Create your own cabal from scratch. You could have a group-wide trigger event that spurs you to form a cabal. One person could start it and the rest be the first recruits. What are you unified by: theology or ideology? A belief or an idea? Maybe you're all after general enlightenment, or maybe you worship Elvis. If nothing else, you're united by your acceptance of magick and your use of it to make sense of things.",
            goals: 'Depends on the focus of your cabal, but you want what any small, motivated group wants: improve yourselves, gain power, be true to your ideals, oppose your enemies, and recruit new followers.',
            assets: "Devotion brings clarity. You know where you stand and who stands with you. You're loyal to each other. You've got clear goals, and they aren't dictated by someone else--you've chosen to be here.",
            liabilities:
                "People assume the worst about your group: you brainwash people, you just want free sex, you just want free money, you're all going to commit suicide, or you're all going to commit murder. (Maybe they're right?) You have a hard time being taken seriously by non-occultists. You have a hard time being taken seriously by occultists who really know the score and who assume you're another bunch of crystal-waving tree-huggers. (Maybe they're right?) Most cabals think you're wrong and are out to prove it. Also, internal politics and in-fighting could weaken your group.",
            examples: [
                {
                    name: 'Mobius Dick',
                    description:
                        "Herman Melville's masterwork isn't just the seminal literary expression of the American spirit. It's also an occult text that, if read properly, unlocks the secret soul of nature, the sea, and the great American nation. You chosen few have unlocked its magick meaning. Now you must undergo the perils described within to take your destined positions as the captain and crew of the ship of state. But will you steer clear of the pale leviathan? Or will one alone escape to tell the tale?",
                },
                {
                    name: 'The Wild Hunt',
                    description:
                        "The selfish 'epideromancy' practiced by debased adepts outside of your faith is a perversion of the true spirit of flesh control. It was meant to be a sacrament. Instead of the masturbatory self-mutilation the 'postmodern' adepts use to 'charge up,' you gain power the real way: by the sacred wounds inflicted on one another by other members of the Hunt. These wounds give you the power to transform your bodies, letting your true animal features emerge. The Hunt roams the Pine Barrens of New Jersey, wild and free, unfettered by law or technology. Woe to those who intrude on your turf.",
                },
                {
                    name: 'The Mutual Aid Society',
                    description:
                        "Short version? You're like the Freemasons, only much smaller, and your ritual mumbo-jumbo actually influences something other than jack and shit. Long version? You're a group of avatars who have, over several years, become close friends and boon companions. You've formally sworn that each of you will do all he or she reasonably can to aid the others in need--or simply help them get ahead in life, love, or business. Over the years, you've given each other loans and hot real estate tips, just like the Masons. Unlike the Masons, you've also buried two dead bodies. No one said avatar politics were a picnic. That's why it's good to have friends.",
                },
            ],
        },
        {
            name: 'CLUED-IN MUNDANES',
            description:
                "Ignorant people can't do magick, but that doesn't mean every magick virgin is ignorant. Small and dedicated groups of savvy normal folk have proven surprisingly effective at shaking up the occult underground. (At least it's surprising to adepts, who often regard anyone with a money-market account as a pathetic, deluded drone.) Maybe you're interested in manipulating magick without the associated sacrifices. (What better way than by manipulating the magi?) Maybe you're recovering seekers who just couldn't get it or decided you didn't want it. Maybe you've seen the dark side and know enough to hack it off at the knees.",
            goals: 'Much like a magick cabal, only probably less weird and more practical. You define your own ultimate goals, but defending yourselves, harming enemies, and powering up are almost certain to be ancillary objectives.',
            assets: "No crazed obsessional behaviors. Also, unlike almost every adept, you find it easy to just say 'no' to Faustian pacts, turn your back on promises of occult power, and chuck the Big Booke of Uncleane Incantationnes in the nearest incinerator. Because you have consensus views of reality, it's much easier for you to get along with each other, and almost everyone else. In terms of credit rating, criminal record, psychological history, and personal popularity, you're probably light-years ahead of the serious adepts.",
            liabilities:
                "Not to put a fine point on it, but you have no funky powers. If you're allying with adepts, they may not take you seriously. If you're trying to stop adepts (or play them for your own advantage), well, they hate that shit. And they're not known for timidity when wrecking the lives of ordinary folk.",
            examples: [
                {
                    name: 'Guns Against Magick',
                    description:
                        "You and magick got off on the wrong foot: magick's foot, in your ass. At first, you and your buddies wanted to expose magick to the world. That didn't work out real well: you all lost your jobs, a couple of you spent some time in the big house or the bughouse, and not all of your pals made it out alive. But the survivors now have a simpler goal: kill every adept you meet. You're not sure if the magick makes 'em crazy or if the crazy makes 'em magick, but either way there's only one solution. You know enough to be cautious, which means you know more than enough to be dangerous.",
                },
                {
                    name: 'Enterprising Ladies',
                    description:
                        "The Mafia has a problem with women in the business. Your group of gangster molls has joined forces to build a feminine power base inside the criminal underworld, and you're ready to scheme your way to the top. But you need an edge. The Mob has standing orders to whack all adepts, thanks to some decades-old bad blood that spooked the leadership from ever cutting deals with the occult underground. Yet a pocketful of dukes could be just what you need. You aren't the only ones who think magick and the Mafia belong together. As insider-outsiders you can recruit dukes to work for ambitious young gangsters, and vice versa. You cut the deals, you bridge the gap, and you skim the profits and power that rise to the top. Just keep it quiet--until the day you make your move to get a seat at the big table.",
                },
                {
                    name: 'The Tuxedo Brigade',
                    description:
                        "None of you can do magick. You can make things disappear and you can delude the minds of mortals, you can vanish from plain sight and slip out of straitjackets, you can dazzle and delight, you can bewitch and bewilder and befuddle. You just don't do any of it with magick. You were illusionists and con men and card sharps and escape artists who all went looking for the Real Thing. But when you found it, you discovered the price was too high and the payoff too freaky. By that time, however, you'd convinced all those socially inept weirdoes that you already had genuine juice. You're players because no cell can hold you, no one can ever fully disarm you, and no one can figure out your taboos. Abracadabra.",
                },
            ],
        },
    ],
}
