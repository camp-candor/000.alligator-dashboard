export interface TriggerEventExample {
    title: string
    text: string
}

export interface GroupExample {
    title: string
    text: string
}

export interface GroupTypeData {
    name: string
    description: string
    goals: string
    assets: string
    liabilities: string
    examples: GroupExample[]
}

export const TRIGGER_EVENTS_INTRO = [
    "In a street campaign, you are a normal person entering an abnormal world. You understand that there are strange things out there, and great secrets to explore, but you know little more about those hidden lands than any ordinary person on the street. You do have one advantage over another ordinary person: you've experienced a trigger event.",
    "This is something in your life that has opened your eyes to the existence of the occult underground. The three street witnesses in the last chapter are examples of trigger events: Ruth Pechvogel's cave dive into an impossible chapel, Agnes Veuve's encounter with a death that was not death, and Remy Dole's night of unbelievable passion. All three of these people have been touched by the unnatural, just as you have been.",
    "To prepare for a street campaign, come up with your trigger event. You don't have to know anything else about yourself at this point. Just make up a strange experience and go from there. Your GM can help you with this. If you have an idea, she can ask you questions about it to flesh it out. The others in your group can do this as well.",
    "Imagine it's a winter's night. You and the others have each come to a snowbound inn to escape the cold world beyond. A fire crackles. In this quiet space, over steaming mugs of hard cider, the bartender asks a simple question: What is the strangest thing you've ever experienced?",
    'Go around the table and tell your trigger events. Ask each other questions, compare experiences, and flesh out your stories.',
]

export const TRIGGER_EVENTS_EXAMPLES: TriggerEventExample[] = [
    {
        title: "You're eight years old",
        text: "You're eight years old, and for the first time you are staying over at a friend's house. You both have crept into the attic with your blankets and pillows, and late into the night you tell each other jokes and read comic books. Finally you fall asleep. But you awaken a few hours later, before dawn when it is still dark. There is an old chest nearby. From the soft glow of the nightlight your friend's mother plugged into the wall socket that afternoon you can see a little girl squatting on the chest, staring at you, and she frowns and says: 'Don't look at me. Don't look at me!' You shut your eyes tight for almost two minutes before you risk peeking again, and she is gone. But you remember her eyes, sunken from hunger, with a hatred you never even knew could exist focused directly on you.",
    },
    {
        title: 'On your fifteenth birthday',
        text: "On your fifteenth birthday, your parents gave you a puppy. You loved that dog. But your grandfather, who lived down the street, hated her. When you walked by with the puppy on a leash, your grandfather would come to the window of his run-down old house and scowl. One evening you came home late and your parents said the dog had run away. You ran out into the night to find her. Your grandfather was sitting on his porch and he called you over, looking grave. 'I ate her,' he said. 'I had to. She had your grandmother's eyes.' He would never speak of this again. Your parents didn't believe you. Two years later, he died of a heart attack.",
    },
    {
        title: 'Your karate instructor',
        text: "Your karate instructor has an 'unofficial' requirement for black belt. You have to go to Jolly Roger's, the local biker bar, and pick a fight. When your pal Ron was up for promotion you went with him, even though you were just a green belt. The guy Ron messed with--skinny guy with all these tattoos--rolled his eyes and sighed, but eventually went outside to fight. Out in the parking lot, he just reached over and pulled off Ron's nose. Just pinched it off like a piece of clay and threw it behind the dumpster, where you had to go and find it so the doctors could reattach it. Ron said the guy must have had a wire cutter in his hand or something, but you saw it. You were there and he did it with just his fingertips. Right then you decided that, compared to that guy with the tats, karate was bullshit. The weird thing was, you and Ron later realized you'd been at the wrong bar the whole time.",
    },
    {
        title: 'You were in a highway construction site',
        text: "You were in a highway construction site, looking for a place to sleep, when you saw these two old geezers glaring at one another by a half-done overpass. They were talking some language that was mostly phlegm, but one said something about 'John Dillinger' and the other said something about 'Genghis Khan.' They coughed and blathered some more, then shook hands and said 'winner take all.' They opened these big black suitcases and pulled out robots. Weird robots. One was like an ape made out of sawed-apart pistols and shotguns, and the other was this bright silver alligator. When the robots started to fight, you wanted to get closer, and that's when the old guys noticed you. They just pointed and the robots took off after you. Lucky they'd already hurt each other, 'cause you barely got over the fence before them. Alligator still took a piece of your heel.",
    },
    {
        title: "You weren't quite old enough",
        text: "You weren't quite old enough to go to the movies yourself, but you could sense that the local theater--the Platinum--was a magical place. You snuck in to see Jaws and E.T. and the other, weirder films they showed--The Cabinet of Doctor Caligari and The Deadcoat and Clash By Night, but the guy who ran it kept kicking you out. The Platinum eventually closed down when the multiplex moved in, but one night you saw people going there and you snuck in one last time. It was the people who'd worked there--the owner and the ticket girl and the guy from the popcorn counter--but they were all dressed like characters from Casablanca or Key Largo. A black-and-white movie was playing, one you'd never seen, and one by one they started stepping up and into the screen. As they did, they got big and flickery and entered the action, becoming the movie. When just the owner was left, you ran up and begged him to take you too, but he just snickered and said something about how, after him, 'Cinnamon Nancy' was going to be dead. Then he stepped in and the lights went out. You thought it was all a dream until last week, when you caught the last half of that movie on late-night cable. It was titled Cold House With Mirrored Door.",
    },
    {
        title: 'You were ten',
        text: "You were ten when your parents burned. Your house burned, your two family cats burned, and you should have burned up too, except for the man with the mismatched eyes. He just walked in through the flames, looked at you, and said 'Want to live?' You nodded and he pulled you out. Fire was all around, and smoke, and you know now that you should have died from carbon monoxide, smoke inhalation, or even heat prostration, but he took your hand and you just walked out. When you got outside he said, 'I may have need of you some day. Do not marry or form any permanent attachments. Become a fire fighter. I'll come when you're twenty-six.' The guys at the station are planning a big party. You'll be twenty-six next Wednesday.",
    },
]

export const CREATING_YOUR_GROUP_INTRO = [
    "You're not going on this journey alone. There's a group of people you're working with to pursue your goals, people who are after some of the same things you are and who have trigger events of their own. The GM may have a plan for the kind of group you form, or you may decide this for yourself.",
    'You need to know why your group is working together and what your common goals are. By defining your group, you help define the relationships your group has with other people and groups you meet.',
    'Three types of groups are described here, but the nature of your group may change over time. These are just points of departure so everyone in your group knows where to begin.',
]

export const GROUP_TYPES: GroupTypeData[] = [
    {
        name: 'Circle of Friends',
        description:
            "Your group is joined by the bonds of friendship. Before you even get into anything weird, you're already a team who trust and rely on each other. As a group, you explore the unknown and hang together as long as you can.",
        goals: "You each have your own personal goals, but as a group, you're just concerned with holding to the ride of life and taking care of the people who mean the most to you. Your circle of friends is the most important thing in your world, and you want to protect each other.",
        assets: "You're determined to stick together come Hell or high water. You know each other well and trust each other completely.",
        liabilities:
            "Sometimes friends piss each other off, or worse. You probably don't have the range of skills and experiences that formalized groups do. No one is going to take a bunch of dilettantes like you seriously. Since you live real lives outside of the occult underground, you're more vulnerable to those who would hurt you.",
        examples: [
            {
                title: 'Dot Gone',
                text: "The members of your group were co-workers at a local dot-com that went bust. The big project you all worked on was a data sniffer that could correlate seemingly unrelated events by performing text searches on news sites, looking for patterns in global events that could indicate market trends. You began getting some very strange results, and then your stock tanked, the founder spontaneously combusted, and one of the shadowy venture capitalists behind the project stepped in and took all the code. In the weeks since you lost your jobs, you've begun to suspect you're under surveillance. But from whom, and why?",
            },
            {
                title: 'The Friends of Charlie Verrick',
                text: "Charlie was everyone's best friend in college. He was always three degrees past what anyone else was willing to do. When you were sweating through finals, Charlie blew his GPA to hunt for lost cities in Peru. When you went to the kegger, Charlie brought the Hell's Angels. And when 9/11 went down, Charlie was a paramedic killed by debris. After the funeral, you all made a decision: it's time to do things Charlie's way. You're walking away from your comfortable lives to discover the secret world around you, and make it a better and more interesting place. The funny thing is that Charlie is right there with you, talking to you in your dreams about what you could become.",
            },
            {
                title: 'Cabana Boys',
                text: "In your small resort town, there's a pretty big divide between the Haves and Have Nots. You and your buddies were Nots in terms of money, but you've always been Haves when it comes to looks. Now you're in your prime and while you may put 'Tennis Instructor' or 'Pool Attendant' or 'Chauffeur' or 'Gardener' on your tax forms, you're really pretty much kept men for widows, spinster daughters, or lonesome wives attached to one of the five local Have families. But you're learning that all is not happiness and light for the rich and beautiful people. They scheme and plot constantly--and viciously. 'Accidental' deaths, mysterious reversals of fortune, and murky betrayals are their bread and butter. There's something weirdly rotten about this town. You never meant to get tangled in a web of intrigue, but it's increasingly obvious that if you're not the spider then you're the helpless, struggling fly.",
            },
        ],
    },
    {
        name: 'Occult Investigators',
        description:
            "You know the world is a dark and scary place. Your group is trying to figure out just what the heck is going on in this so-called 'occult underground' and whether it's dangerous to the world at large. You might be a secret government task force, you might be the staff of a paranormal-investigation television show or magazine, or you might just be a bunch of would-be Van Helsings out to stop the Draculas of the modern world.",
        goals: "Find out as much as you can about the occult underground. When you find something ugly going on, expose it or stop it or both. Don't get killed. Don't turn to the dark side, whatever that is.",
        assets: "Your curiosity is a good reason to get involved in things. You expect the worst, and are pragmatic about the threats you face so you're well-prepared. You aren't likely to get suckered.",
        liabilities:
            "You don't know what's really going on with the occult underground. Your actions might backfire and get you in trouble with the authorities. When you gaze into the abyss, the abyss gazes into you; when you battle monsters, you can become a monster.",
        examples: [
            {
                title: 'Lab Section Six',
                text: "Professor Morbius is a weird old guy, but you knew that when you signed up for his Psychology Open Study Course. You'd heard the rumors: alchemy, magic rituals, spirit summoning, all sorts of wack stuff that puts the 'para' in front of 'psychology.' You and your fellow grad students comprise lab section six of the course, and the prof has given you your assignment for the semester. It's a hundred percent of your grade, all wrapped up in a nice little bundle: get off campus, mix it up with the alternative-spirituality community, and see just how deep the subculture goes. Wicca, Santeria, Rastafarianism, sure, but what else is out there? If this town has a cutting edge of the occult, your grade depends on finding it.",
            },
            {
                title: 'Sleepy Holler',
                text: "Time passes slow out here in the boonies. You work for the county laying asphalt, tinker with that car up on blocks in the back yard, and hunt quail with a shotgun in one hand and a beer in the other. But you and the boys down at the bar have a secret: when you were just kids, Old Momma Voodoo showed you the cave where she said the angel lived, and told you how people from the city would sometimes come out looking to take that poor creature's wings on account of they worshipped the devil. You could even hear it in there, deep under the earth, singing so faintly but so sweetly it near broke your heart just to listen. Now Old Momma is gone, and you and the boys are the guardians of the cave. But you've had enough of these freaks coming out here and making trouble for that poor thing in the earth. You're gonna take the fight to them. Go to the city, find their devil's temple, and put paid to those sunsabitches once and for all. Show them how justice works down in the Holler.",
            },
            {
                title: "The DEA's Dirty Dawgs",
                text: "It all started because you figured the Army sounded like more fun than technical school--and sure enough, it was. You all wound up detached to a covert South American command, a joint duty with the Drug Enforcement Agency, and that's where the ethics got confusing. I mean, kill a drug kingpin's bodyguard and you're doing your job. Blow up his house and his smuggling boats and you're a hero. But put one sticky finger on any of his durable consumer goods and suddenly you're a rogue, out of control, dishonorably discharged and shipped back home in disgrace. Lucky thing you didn't squeal about any of the stuff you saw in ol' Pablo's secret sub-basement: stuff like the moving head in the jar with the metal nose, and those weird glass birds that actually talked. You'd have got a Section 8 instead. Now you're wondering what else is going on. Fortunately, not all your Army pals think you're crooked--and not all your DEA friends think you're crazy. Besides, it'd be a shame to let all that expensive demolitions training go to waste, right?",
            },
        ],
    },
    {
        name: 'Vigilantes',
        description:
            "Something bad is happening, and the cops aren't doing jack. You've hooked up with a few other like-minded people to take action. You aren't looking for trouble, but you sure aren't going to tolerate it. You believe the trail leads to some high weirdness, and you're determined to follow it right into the heart of darkness if that's what it takes.",
        goals: "You've got some sort of a clear agenda, such as 'help people in trouble,' or 'stop psychos from screwing up our kids,' or 'destroy all monsters.' You've got your group view of the way things ought to be and you're dedicated to enforcing it.",
        assets: "Your motivation is clear: beat some sense into the world. You know the occult underground can mean trouble for everyone, and it's also a bit short on heroes. Since you've got a definite agenda, plot hooks are pretty simple.",
        liabilities:
            "You're a bunch of amateur meddlers without a real power base. You're idealistic and could be manipulated by those more cynical than you. Since you aren't after power (the way many people are), you may not have the resources it takes to survive when you tick off the wrong people.",
        examples: [
            {
                title: 'Curb Service',
                text: "Being a valet is a crap job, no doubt, but it's what you and your buddies do to pay the bills. Now and then you take a little spin in some yupscale bastard's beamer, which you consider a perk. Then two of you were 'on break,' cruising through downtown in a freaking Hummer, when you saw a couple punks stomping on some homeless guy. Wham! You were on the sidewalk in seconds, kicking the crap out of those jerks, and then you drove the poor old man to the free clinic. As he got out of the truck, he turned and said: 'There are a thousand more like me every day.' That's when it hit you. You've got an endless supply of cars you never drive twice, you've got a monkey uniform that means nobody looks at you twice, and you're insanely unsupervised. You can fight crime. You can change this city one hell-bent joyride at a time.",
            },
            {
                title: 'The Star Chamber',
                text: "You started out as a group of like-minded professionals, getting together to bitch about being women in 'masculine' jobs like law enforcement, newspaper reporting, or the D.A.'s office. But it changed with Otis Smallbury. He was guilty. You all knew he was guilty. But you couldn't get the evidence admitted in court, and you couldn't publish without further wrecking his victims' lives, and legally, you couldn't do anything but watch him walk. That was the night you decided that laws are like a pair of tight pantyhose: justice looks better with them on, but sometimes has to lose them for comfort. Now your little secret group has grown. You don't act often, but you do act decisively.",
            },
            {
                title: 'The Lifers',
                text: "You're an odd bunch. All different ages. All different walks of life. All different political views and backgrounds. And all different fatal diseases. HIV, for a few of you. Or a slowly-growing rhinopharyngeal cancer, far too close to the brain to operate. Perhaps the ultra-rare and invariably fatal Berrinton's Syndrome. Not much in common except you've all got five years to live, max, and you're all looking at a slow, nasty, painful decline. But while other 'support groups' press for acceptance and resignation, you've made a pact to flirt with disaster in the name of renewal. Some want revenge on a criminal world. Others want to make a statement, or to make the world just a tiny bit better. Some just want to die fast and hard instead of slow and whimpering. But you all agree on one principle: If you gotta go, why not go in a blaze of glory?",
            },
        ],
    },
]
