export interface FormulaOutlineStep {
    id: string
    text: string
    substeps?: string[]
}

export interface AdeptsContinuedData {
    title: string
    pageNumStart: number
    pageNumEnd: number
    sections: {
        title: string
        paragraphs: string[]
        outline?: FormulaOutlineStep[]
        rules?: { num: string; title: string; content: string }[]
        sidebar?: {
            title: string
            content: string[]
        }
    }[]
}

export const ADEPTS_CONTINUED_DATA: AdeptsContinuedData = {
    title: 'Chapter Ten: Adepts (Formulas & Creating Schools)',
    pageNumStart: 164,
    pageNumEnd: 167,
    sections: [
        {
            title: 'CREATING NEW FORMULA SPELLS',
            paragraphs: [
                "Formula spells are great, aren't they? Reliable, predictable, dependable--not adjectives that get much play in the occult underground. Naturally, many adepts who've had successes with spontaneous effects want to make those effects into trusty formulas. Unfortunately, this is hard to do with an established school of magick. In fact, the more established a system is, the harder it becomes to develop new formulas.",
                "When Daphnee Lee had the flash of insight that let her create Pornomancy, it was an ecstasy of mystic creation. It seemed to her that endless effects were possible in that first second, when the reality of the Naked Goddess seemed to make everything in the world make sense. However, as soon as she decided one thing that Pornomancy stood for, as soon as she set any priority at all, it necessarily cut off options. Everything couldn't be the most important thing: once the most important thing (the central paradox) had been realized, many options became contradictory, impossible, or (worst of all) irrelevant. The more detailed the school became, the more it defined what it couldn't be. A system of mystic thought has to stand for various things, and since every idea has antithetical ideas (taboos and heresies), definition reduces possibility. For every thing a school can do, it rules out hundreds or thousands of other ideas.",
                'What you run into is a kind of progression where it gets more and more difficult to shoehorn new effects into the old concept. The first several formulas are very easy, but they get harder and harder as time goes on. By the time a dozen rote spells are developed, the idea has become fairly specific and restrictive.',
                "Of course, the same school can mean very different things to different people, so it's easier to make up new formulas if you don't have your beliefs cast into someone else's mold. The more formula spells you learn, the more pegged down your vision of the school becomes. This has two effects. One is that it makes it harder to learn other rote spells. The other is that it becomes harder to cast spontaneous magick. But we'll get to that presently. Right now, you probably want the rules for making formulas of your own.",
            ],
            sidebar: {
                title: "Example: Cletus Crowe's Formula Search",
                content: [
                    "In the course of his jobs (as cop and as Sleeper) Cletus Crowe meets a lot of people. He's got no particular gift for remembering names, so one day he decides to use Cliomancy to remember the name of someone he encounters whom he's met before. It's not a use of the spell Trivia because the fact he's trying to dredge up isn't common knowledge, but (his GM decides) it does fall within the random magick domain of Cliomancy because it deals with history and memory. Cletus casts the spell for four minor charges, and it's useful. He decides to formulize it.",
                    "The next five times Cletus uses his spell (which he starts calling 'Total Recall') he spends an experience point as well. This represents him thinking about the spell, studying it, and concentrating on how and why it has to work. When he's spent the five points, he's ready to try a ritual.",
                    "Cletus decides that for his ritual he's going to read every entry in an antique phone book from his city. His GM decides that being able to remember someone's name is a pretty mild trick, so she says the completed formula spell costs but a single minor charge. However, his ritual is going to require a significant charge just to get started. Furthermore, Cletus already knows fifteen formula spells. 'Total Recall' will kick him up to sixteen, so that's two more significant charges (one for his fifteenth spell, one for his sixteenth).",
                    "Cletus slogs his way through the phone book, spends three significant charges and one minor one, then rolls against his Cliomancy: 50%. Sadly for him, he rolls a 97 and fails even with a flip-flop. Unless he can re-roll for some reason, he can kiss his experience points and charges goodbye--and probably say 'howdy' to some form of significant unnatural effect.",
                ],
            },
        },
        {
            title: 'MECHANICS OF FORMULATION',
            paragraphs: [
                "Once you've decided you want to formulize an effect you can already do as a random spell, spend 1 experience point every time you cast it successfully after that. When you've spent five points that way, you can attempt a ritual to formulize the spell. (If you cast the spell randomly without spending the experience point, that does not count towards the five-cast minimum but neither does it disrupt your plans for the formula.)",
                "After your five successes, you've kind of got the hang of the effect and you can script a ritual to symbolically tie the action to your understanding of the system. This should be pretty elaborate--and after all, it's more fun to come up with a baroque and involved ritual than to just do some point twinking. The symbolism doesn't have to make sense to anyone but you, but you should be able to justify or explain every part of it. Naturally, you have to spend some charges (explained later) and there's no guarantee of success.",
                "If you've done the spell five times, your GM has to have a pretty good feel for its effects, so she tells you how much it will cost you to cast the spell once it becomes a formula. Usually the charge cost goes down, though it can (rarely) increase if the GM decides she's been letting you off easy. If the spell is going to be a minor-charge spell, you spend its cost plus one significant charge. If you already know fourteen formula spells (either minor or significant) you have to pay more. Specifically, it's another significant charge to get the fifteenth spell, two charges for the sixteenth, and so forth. Spend the charges, make a roll against your skill. If you succeed, the spell becomes a formula. If you fail, you lose the charges and get a significant unnatural effect or two. (Your GM may give you bonuses to your skill percentile if your ritual is particularly elaborate or cool--her choice.)",
                "To make a significant formula spell, you can spend one major charge and roll for your ritual. Or you can spend the spell's cost plus two significant charges, along with two additional significant charges for every rote past fourteen--so if it's your fifteenth spell, that's two extra. Your sixteenth is four extra, and so forth. If you botch this roll, you lose all the charges you're carrying and you get a loose major unnatural effect (or its equivalent in significant and minor effects) rolling around, too.",
                "Any time you complete one of these rituals, you have to take a stress check against the Unnatural. It's a rank-5 check if you're trying to create a minor-charge formula. If you're going after a significant spell, it's a rank-10 stress check. You make this check regardless of whether the ritual succeeds or fails. (Though if it fails, you may have to make some Self or Helplessness rolls as well.)",
            ],
        },
        {
            title: 'MECHANICS OUTLINE',
            paragraphs: [
                'The step-by-step schematic for stabilizing spontaneous insight into reliable, structured formula:',
            ],
            outline: [
                {
                    id: 'I',
                    text: 'Cast the spell five times as a random spell, spending an experience point each time. Your GM decides what the spell should cost as a formula.',
                },
                {
                    id: 'II',
                    text: 'Develop a ritual tying the new effect to the current system.',
                },
                {
                    id: 'III',
                    text: 'Perform the ritual.',
                    substeps: [
                        'A. Minor formula spell:',
                        '   1. Calculate the cost in charges:',
                        '      a. Spend the minor charges the formula version costs.',
                        '      b. Spend an additional significant charge.',
                        '      c. Spend one more significant charge for every formula spell you know past fourteen (including the new one).',
                        '   2. Roll against your skill:',
                        '      a. If it succeeds, you get a new formula spell.',
                        '      b. If it fails, you lose the charges you put up and unnatural phenomena occur.',
                        '   3. Make a rank-5 Unnatural stress check.',
                        'B. Significant formula spell:',
                        '   1. Spend one major charge or calculate the cost in charges:',
                        '      a. Spend the significant charges the formula version costs.',
                        '      b. Spend two more significant charges.',
                        '      c. Spend two more significant charges for every formula spell you know past fourteen (including the new one).',
                        '   2. Roll against your skill:',
                        '      a. If it succeeds, you get a new formula spell.',
                        '      b. If it fails, you lose all your charges and unnatural phenomena occur.',
                        '   3. Make a rank-10 Unnatural stress check.',
                    ],
                },
            ],
        },
        {
            title: 'LEARNING NEW FORMULA SPELLS',
            paragraphs: [
                "Learning a new formula from someone else is a lot easier than building one from scratch. At least, it's easier in terms of the objective effort of gaining the spell. One must, however, consider the bullshit rigmarole that any given teacher is almost certain to inflict on a given student. Mileage varies, of course: one teacher may agree to teach you a new formula for a flat $20,000 in gold bullion. Another may require favors of a more personal nature. A third could set up a simple exchange like 'Wanna learn my spell? Okay. But you gotta go get all wetworky on this punk who pissed me off. Bring me his heart and I'll teach you the spell. No, the ears ain't good enough.'",
                "Once the mentor has been mollified (or compelled, if you're into that sort of thing), it takes about a month of the standard mystic training hooplah--riddles, weird mental exercises, chanting, meditation, etc. During this time, the student is expected to be studying about eight hours a day. At the end of that time, spend 5 experience points for a minor spell, or 10 for a significant one, and it's yours.",
            ],
        },
        {
            title: 'DRAWBACKS OF FORMULA SPELLS',
            paragraphs: [
                "As stated earlier, there's a problem with getting your magick to do something specific and reliable: it becomes harder to do things that are spontaneous and unique. Magick is like a map that creates the land it describes. When a section goes from terra incognita to a known quantity, all the other things that could have been there are, by definition, no longer present.",
                'Thus, an adept who gets too hung up on certainty has a tendency to calcify. His definition of his particular -mancy becomes stagnant, rigid, and predictable.',
                'In game terms, it becomes harder to cast spontaneous spells. An adept can know fourteen formula spells and still retain enough flexibility to work well on the fly. Once a fifteenth formula is learned, that adept takes a -10% penalty to his skill when casting spontaneous works. Each additional rote spell increases the penalty by 10%, until the adept loses the ability to do any impromptu effects.',
                "There's a way out of this, of course: what an adept loses in flexibility, he can compensate for with raw power. Each 10% of penalty can be bought off with a minor charge--for that one spontaneous spell.",
                "(Note that ignorance doesn't make spontaneous magick any easier. If you only know three formula spells, it doesn't give some farcical +100% skill bonus with off-the-cuff sorcery. Similarly, paying a minor charge can only offset the penalty. It can't make a spell any easier if there's no penalty.)",
            ],
        },
        {
            title: 'CREATING NEW SCHOOLS',
            paragraphs: [
                "If none of the schools presented in this rulebook float your boat, you can always make up your own school of magick. Caveat Emptor though: these rules are really flexible and put a lot of design power in your hands. Use them maturely. You should create your school in concert with the GM, so you build something that fits into the game instead of something that warps the game to fit around it. GMs should design new schools to challenge you, not just to push you around or give you insurmountable obstacles. This should be self-evident, but every time a system provides this kind of creative input, it's open to abuse from power-mad min-maxers.",
                "All we can do is encourage you to exercise caution and discretion. Anyone who fools the GM into letting him make an uber-powerful or ultra-versatile school of magick makes his magick the center of the game--at the expense of the GM's plot and the rest of the group's fun. A GM who uses these rules to make powerful schools of magick had better expect the group to try the same trick--but an arms race based on dinking the rules isn't really what this should be about.",
                "Enough about the wrong way to use these rules. The right way to use them is to create new, innovative, truly unique expressions of your ideas. You shouldn't have to use these because 'the schools here aren't damaging enough'--you should use them because you had a great idea ('Magick based on mathematical paradoxes!') that we weren't smart enough to figure out.",
            ],
        },
        {
            title: 'THE SEVEN RULES OF SCHOOL CREATION',
            paragraphs: [
                'When constructing an original postmodern magickal tradition, follow these strict systemic constraints to ensure game balance and narrative integrity:',
            ],
            rules: [
                {
                    num: 'Rule #1',
                    title: 'GM VETO',
                    content:
                        "This may seem obvious, but we're going to play the GM king card one more time. Your GM knows better than anyone else what is likely to come up in the course of play, which means that she has a better idea of what's going to wreck everyone's fun. An effect that may seem completely innocuous to you may be exactly the right monkey-wrench to ruin the GM's plans. Furthermore, your mileage may vary from game to game. One GM may like your style of magick just fine; another may insist that you change it radically. Here's the thing: they're both right. Campaigns are different, they have different styles and different needs and, consequently, different vulnerabilities. To sum up: when the GM says no, it means no.",
                },
                {
                    num: 'Rule #2',
                    title: 'PARADOX',
                    content:
                        "As we've said, every school of magick is based on a symbolic tension or a central contradiction: Plutomancy requires you to acquire money, and forbids you to spend it. Pornomancy requires you to have sex, but forbids you to have sex for the normal reasons (love, fun or reproduction). Your school needs one of these too. Ideally, it should take a warped reflection of everyday concerns (money or booze, for example) and put a mystic and philosophical spin on it. These ideas are very abstract, and they're supposed to be. Magick is all about finding the underlying laws of the world, and using those laws to manipulate the invisible powers of reality.",
                },
                {
                    num: 'Rule #3',
                    title: 'TABOO',
                    content:
                        "A taboo is something that is anathema to your magick style--something that contradicts or defiles its major precepts. It should come as no surprise that these taboos are often intimately connected to the way \"normal\" people see or do things. Normal people stay sober, see a doctor when they're sick, and generally try to use the best and most modern technology when they build something. Those are the logical things to do. But logic (at least reasonable, mundane, everyday logic) has little place in magickal thinking. The three things mentioned are taboos to the boozehounds, fleshwarpers, and clockworkers because of their symbolic meaning, not their logical effects. That's the esoteric, fancy-pants side of picking a taboo. For game balance, your taboo should also be a headache for you to avoid--either from a practical standpoint (most drunks sober up eventually) or a behavioral standpoint. Taboos give magick teeth. They're part of the price of admission. If magick was just a free ride, all gain and no pain, everyone would do it. But when you have to pay a price, and that price is normalcy--well, a lot of people want off that ride fast. Would you be willing to obtain mystical power if it meant you could never bathe again?",
                },
                {
                    num: 'Rule #4',
                    title: 'CHARGES',
                    content:
                        "The other price of admission is paid in charges. Some schools have easy ways to get charges, others are more difficult. All of them, however, require behavioral concessions from the sorcerer. You can never get a charge through an accidental action, and you can never use magick to perform whatever it is you do to get charged up. (Some cherries let you get free charges, but that's a special case.) Minor charges require minor concessions, obviously. Significant charges require a lot more, and major charges--those should always be insanely difficult to generate, and usually risky as well. As a rule of thumb, a non-textbook magician, when starting out, should be able to generate a minor charge a couple times a day--more often if the school's taboos are particularly harsh, less often if they can hold charges a long time. If a starting magician can get a significant charge at all, it should be rare--once a week or even once a month. Major charges? Probably once in a lifetime.",
                },
                {
                    num: 'Rule #5',
                    title: 'RANDOM MAGICK',
                    content:
                        'Once you know how you\'re paying for effects, you can start thinking about the kinds of effects you want to buy. This should be closely tied to your paradox, your taboo, and your charges. It\'s often a good idea to have a single word that sums up what your magick revolves around: "acquisition" or "affinity" or "the body" are examples from the schools we built. Keep in mind that what your magick means should determine what it can do. You can go the other way \'round, of course, but it\'s much less likely to produce anything really original.',
                },
                {
                    num: 'Rule #6',
                    title: 'FORMULA SPELLS',
                    content:
                        'Now that you know how your magick works and what it does (in general), you can come up with what it does specifically. Write up about five minor and five significant formula spells for your school of magick, making sure your GM agrees about effects, costs, and particulars. (Yes, the rulebook schools get more formula spells; but you have to pay for having your school tailor-made.)',
                },
                {
                    num: 'Rule #7',
                    title: 'BALANCE',
                    content:
                        "This is the trickiest, yet most important part. While many of you out there are going to want your school of magick to do everything better than all the others, it's just not allowed. Otherwise a game of challenges becomes a boring game of inferior opponents, straw men, and paper tigers. You might as well watch television. A balanced school may have advantages, but it pays for them with drawbacks. We can't give you rules for balance: it's something you feel more than something you know. All we can do is offer examples and guidelines. Dipsomancy has some big advantages: it's easy to get charged up, and it's very versatile. These are paid for with big flaws. It's also easy to lose charges, and the more charged up you are, the more penalties all your other skills take. Similarly, fleshwarping has big advantages: you can hurt people real bad, heal people real good, and you can be the prettiest boy on the block when you're not shoving pins under your fingernails. The downside is that you're going to be injured almost constantly, and there's not a lot you can do about it.",
                },
            ],
        },
        {
            title: 'CUSTOMIZING OLD SCHOOLS',
            paragraphs: [
                "Every adept is different, and every adept's vision of their school is unique, even when they have identical effects. If you wish (and your GM agrees) you can alter one or more of the elements of a stock-standard school in order to give your particular take on it.",
                'Use the guidelines given for creating new schools, while changing an element (or elements) of an old school. The most important element is, of course, balance.',
                "Suppose, for example, you're changing Dipsomancy so the taboo is less of a bruiser. You want it fixed so you don't lose your charges when you sober up, but you lose charges whenever you refuse a drink that someone offers you. That's a powerful change because (1) it lets you carry charges a lot longer, (2) it lets you cast spells sober and (3) enemies who are trying to taboo you are in for a nasty surprise when they jump you after they think you should be tabooed out. You can make this advantageous change, but you have to pay for it somewhere else, ideally somewhere that fits in with your vision of why your Dipsomancy is different.",
                "You might decide that your particular take focuses a little more on alcohol as a social tool. Thus, instead of getting minor charges whenever you take a drink, you get a minor whenever someone gives you a drink. Furthermore, instead of using a power vessel, you get significant charges when a complete stranger spontaneously offers you a drink. Now you've got a very interesting Dipsomancy variant that's balanced. (Or not: individual GMs may decide it's not enough.) You can keep your charges a long time, but you can't get them by yourself. You don't need a significant vessel, but you do need a steady supply of strangers. (When does a stranger stop being a stranger? Probably when he tells you his name. Or when he lies about his name.)",
                "Any element of the school's structure can be customized, if you're willing to work out the details with the GM. You can base Epidermomancy on anorexia instead of cutting. Or you could set up Epidermomancy so that you only charge up when others harm you--at your masochistic behest. Or change the taboo so you must take fanatical care of your body, tending to every injury as soon as it's received. As long as you're willing to make the other changes your GM wants in order to make the power level balance, go nuts. One easy fix for a too-strong variant: make every formula spell cost one more charge of the appropriate type.",
                "Ideas that look good on paper may have unforeseen consequences in play. It may turn out that your variant school is weaker than you thought. A kindly GM may let you go back and tweak it more to iron out unforeseen difficulties, or she may just say 'Tough noogies. You're the one who changed it.' On the other hand, if your variant school is stronger and is unbalancing your GM's stories, she has the absolute right to ask you to change stuff. It may seem sad, but it's necessary for the fun of the rest of the group--no one wants to be the Baker Street Irregulars while you hog the spotlight as Sherlock Holmes.",
            ],
        },
        {
            title: 'SOMETHING TO THINK ABOUT',
            paragraphs: [
                'MANCY, MAGY, AND URGY: Technically, the various schools of magick--Dipsomancy, Pornomancy, etc.--should actually be written out as Dipsomagy, Pornomagy, and so forth. The suffix "-mancy" refers to magickal divination, whereas "-magy" means more general forms of magick. Even more technically, a more etymologically correct suffix would be "-urgy," giving us Dipsourgy, Pornourgy, etc. Regardless, "-mancy" is what passed into common currency among the new wave of adepts, and the occult underground is stuck with it--the way normal folks are stuck with people who use "orientated" when they should use "oriented," or who use "literally" when they shouldn\'t use anything at all. Old-school occultists and scholars tend to make a point of using either "-magy" or "-urgy," which makes novice adepts look at them funny. Life goes on.',
                'CHAOS MAGICK: There\'s a real-world style of magick-working known as chaos magick that has nothing to do with Entropomancy or the chaos mages of the occult underground. Chaos magick is a johnny-come-lately style of Western magick that more or less does what voodoo has been doing for 300-plus years, drawing together a variety of personal and cultural symbols into an anarchic, idiosyncratic non-system. The overlap of slang between "chaos magick" and "chaos mages" annoys some people. In fiction, it\'s easy to avoid confusing, overlapping slang like this--but in the real world, language is a virus beyond human control and things like this just happen. Much like the -mancy/-magy/-urgy controversy, adepts just deal with the chaos issue in whatever way makes them happy.',
            ],
        },
    ],
}
