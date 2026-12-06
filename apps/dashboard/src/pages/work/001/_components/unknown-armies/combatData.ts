export interface CombatTableEntry {
    weapon: string
    maxDamage: string | number
    range: string
    ammo: string | number
    special?: string
}

export interface CaliberDamageEntry {
    caliber: string
    damage: string
}

export interface CherryEntry {
    title: string
    description: string
}

export const COMBAT_INTRO = {
    chapter: 'CHAPTER FOUR',
    title: 'COMBAT',
    quote: 'Somewhere out there is someone who had loving parents, watched clouds on a summer\'s day, fell in love, lost a friend, is kind to small animals, and knows how to say "please" and "thank you," and yet somehow the two of you are going to end up in a dirty little room with one knife between you and you are going to have to kill that human being.',
    quoteContinued:
        "It's a terrible thing. Not just because he's come to the same realization and wants to survive just as much as you do, meaning he's going to try and puncture your internal organs to set off a cascading trauma effect that ends with you voiding your bowels, dying alone and removed from everything you've ever loved. No, it's a terrible thing because somewhere along the way you could have made a different choice. You could have avoided that knife, that room, and maybe even found some kind of common ground between the two of you. Or at least, you might have divvied up some turf and left each other alone. That would have been a lot smarter, wouldn't it? Even dogs are smart enough to do that. Now you're staring into the eyes of a fellow human and in a couple minutes one of you is going to be vomiting blood to the rhythm of a fading heartbeat. The survivor is going to remember this night for the rest of his or her life.",
    forensicsHeader: 'FORENSICS',
    forensicsText: [
        'Every rifle and handgun leaves unique marks on bullets, enabling a gun and a fired bullet to be matched up conclusively. The spent cartridge casing left in the weapon (or ejected to the side) also carries a unique mark from the firing pin that can be matched up as well.',
        "Shotguns are a bit different, however, if you're using pellets (also known as \"shot\" such as birdshot or buckshot). The pellets cannot be matched with a particular shotgun, but the metal and plastic cartridge casing that contained the pellets can. Semi-automatic and pump-action shotguns kick these used shells out to the side when fired, but break-open shotguns (such as the familiar double-barrel style) keep the shells inside until manually removed. If you want to kill someone and minimize the evidence, use a break-open shotgun and don't remove the spent shells until you're safely away, or use a pump-action or semi-automatic shotgun and pick up the shells before you leave.",
        'When a firearm is used, it gains a distinctive smell and residue that indicates recent use. Cleaning a used firearm thoroughly can make such determinations much harder. However, residue is also left on the shooter. Tiny particles thrown off by the detonation can easily become lodged in your skin, giving away your recent firearms usage. The more time that passes since the firearm was used, the harder it is to obtain useful forensic evidence from the shooter.',
        "Likewise, shooting someone at close range leaves evidence on their body that shows how close you were when the gun went off. The explosion from the end of the barrel actually tattoos the victim's skin permanently with powder burns, if it's within a few feet or so. If this evidence contradicts the story you tell the police, you're in trouble.",
    ],
}

export const SIX_WAYS_TO_STOP_A_FIGHT = [
    {
        title: 'Surrender',
        description:
            "Is your pride really worth a human life? Drop your weapon, put up your hands, and tell them you're ready to cut a deal. You walk, and in exchange you give them something they need. Sidestep the current agenda. Offer them something unrelated to your dispute, and negotiate to find a solution.",
    },
    {
        title: 'Disarm',
        description:
            "Knife on the table? Throw it out the window. Opponent with a gun? Dodge until he's out of bullets. Deescalate the confrontation to fists, if possible. You can settle your differences with some brawling and still walk away, plus neither one of you has to face a murder charge or a criminal investigation.",
    },
    {
        title: 'Rechannel',
        description:
            "So you have a conflict. Settle it a smarter way. Arm wrestle, play cards, have a scavenger hunt, a drinking contest, anything that lets you establish a winner and a loser. Smart gamblers bet nothing they aren't willing to lose. Why put your life on the line?",
    },
    {
        title: 'Pass the Buck',
        description:
            "Is there somebody more powerful than either one of you who is going to be angry that you two are coming to blows? Pretend you're all in the mafia and you can't just kill each other without kicking your dispute upstairs first. Let that symbolic superior make a decision. You both gain clout for not spilling blood.",
    },
    {
        title: 'Call the Cops',
        description:
            "If you've got a grievance against somebody, let the police do your dirty work. File charges. Get a restraining order. Sue him in civil court for wrongful harm. You can beat him down without throwing a punch.",
    },
    {
        title: 'Run Away',
        description:
            "The hell with it. Who needs this kind of heat? Blow town, get a job someplace else, build a new power base. Is the world really too small for the both of you? It's a big planet out there.",
    },
]

export const INITIATIVE_RULES = {
    header: 'INITIATIVE',
    paragraphs: [
        'In Unknown Armies, combat turns are brief and chaotic. Your initiative determines the order of action. The higher your initiative count, the sooner you get to act.',
        'Rolling Initiative: You roll d100 against your Speed stat or active combat skill (like Struggle or Firearms). If you succeed, your initiative value is the tens digit of your roll. If you fail, your initiative is 0.',
        "Default Initiative: If you don't roll, or choose to act cautiously, your initiative is equal to your Speed stat divided by 10 (rounded down).",
        'Ambush Initiative: If you catch your target completely by surprise, you act automatically first. Ambushers get an initiative count of 10.',
        'Improving Initiative: You can focus entirely on speed, taking a -10% penalty to your combat action roll in order to add +1 to your initiative count.',
        'Tied Initiative: If two characters have the same initiative count, the one with the higher Speed stat goes first. If still tied, actions occur simultaneously.',
    ],
}

export const ATTACKING_RULES = {
    header: 'ATTACKING',
    paragraphs: [
        'To attack someone, you roll d100 against your combat skill.',
        'Struggle: Used for hand-to-hand combat, brawling, grabbing, and throwing.',
        'Firearms: Used for shooting pistols, rifles, and shotguns.',
        'Drawing a Weapon: Drawing a weapon takes a turn unless you succeed on a Speed check. If you fail the Speed check, you draw the weapon but cannot attack this turn.',
        'Attack Shifts: Difficult circumstances (poor lighting, moving targets, long distance) apply shifts. A -10% shift means you subtract 10% from your skill rating before rolling.',
        'Focus Shifts: If you spend a turn aiming or concentrating, you can gain a +10% focus shift on your next attack.',
    ],
}

export const DODGING_RULES = {
    header: 'DODGING',
    paragraphs: [
        'You can choose to actively defend against an attack.',
        "Dodging: To dodge, you must declare you are dodging at the start of the combat round. You roll against your Dodge skill (or Speed stat). A success means the attacker's roll must be equal to or under their skill, but also under your dodge roll to hit you. If you succeed on your dodge roll, you are extremely hard to hit.",
    ],
}

export const DAMAGE_RULES = {
    header: 'DAMAGE',
    paragraphs: [
        "When you hit, you inflict damage. Damage reduces the target's Wound Points.",
        'Firearms Damage: Firearms damage is extremely lethal. On a successful Firearms hit, the damage is equal to the sum of the dice rolled (e.g., if you roll 35 to hit, you deal 3 + 5 = 8 damage), or for larger calibers, it is the roll itself! In UA2e, firearms deal the roll itself as damage if the roll succeeds, up to a maximum based on the caliber. If you roll 35 and succeed, you deal 35 damage! If the maximum for a 9mm pistol is 50, a roll of 55 would succeed but deal only 50 damage. This makes guns extremely deadly!',
        'Called Shots: You can declare a called shot to a specific body part (like the head or leg) for a -20% skill penalty. If you succeed, you bypass armor or deal maximum damage.',
        'Multiple Shots: Semi-automatic weapons allow you to fire multiple times. Each additional shot after the first in a single turn suffers a cumulative -20% penalty.',
        'Suppressive Fire: You can spray an area to force opponents to take cover. Anyone in the area must make a stress check (Violence) or flee.',
    ],
}

export const FIREARMS_TABLE: CombatTableEntry[] = [
    {
        weapon: '.22 Revolver',
        maxDamage: 30,
        range: 'Close',
        ammo: 6,
        special: 'Easily concealed, low recoil',
    },
    {
        weapon: '9mm Pistol',
        maxDamage: 50,
        range: 'Medium',
        ammo: 15,
        special: 'Standard police weapon, reliable',
    },
    {
        weapon: '.357 Magnum',
        maxDamage: 70,
        range: 'Medium',
        ammo: 6,
        special: 'High stopping power, loud',
    },
    {
        weapon: '12-Gauge Shotgun',
        maxDamage: 80,
        range: 'Close/Med',
        ammo: 5,
        special: 'Spreads pellets, brutal damage',
    },
    {
        weapon: '.30-06 Rifle',
        maxDamage: 90,
        range: 'Long',
        ammo: 5,
        special: 'Sniper capability, high armor pierce',
    },
]

export const MELEE_TABLE: CombatTableEntry[] = [
    {
        weapon: 'Fist / Kick',
        maxDamage: 'Sum',
        range: 'Contact',
        ammo: '--',
        special: 'Brawling, non-lethal default',
    },
    {
        weapon: 'Blackjack',
        maxDamage: 'Sum + 2',
        range: 'Contact',
        ammo: '--',
        special: 'Stuns target on matched success',
    },
    {
        weapon: 'Knife',
        maxDamage: 'Sum + 5',
        range: 'Contact',
        ammo: '--',
        special: 'Concealable, ignores clothing armor',
    },
    {
        weapon: 'Baseball Bat',
        maxDamage: 'Sum + 8',
        range: 'Contact',
        ammo: '--',
        special: 'Heavy impact, easily broken',
    },
    {
        weapon: 'Katana',
        maxDamage: 'Sum + 12',
        range: 'Contact',
        ammo: '--',
        special: 'Two-handed, deadly slashing',
    },
]

export const CALIBER_DAMAGE: CaliberDamageEntry[] = [
    { caliber: '.22 caliber', damage: 'Roll (Max 30)' },
    { caliber: '.32 caliber', damage: 'Roll (Max 40)' },
    { caliber: '9mm / .38 caliber', damage: 'Roll (Max 50)' },
    { caliber: '.45 / .357 caliber', damage: 'Roll (Max 60)' },
    { caliber: '.44 Magnum', damage: 'Roll (Max 75)' },
    { caliber: '12-Gauge Shotgun', damage: 'Roll (Max 80)' },
    { caliber: '.30-06 Rifle', damage: 'Roll (Max 90)' },
]

export const FULL_AUTO_RULES = {
    header: 'FULL-AUTO WEAPONS',
    paragraphs: [
        'Fully automatic weapons can fire bursts. A burst adds +20% to hit and deals +10 damage. A full spray attacks everyone in a cone, dividing your skill among targets.',
    ],
}

export const SPECIAL_AMMO_AND_VESTS = {
    header: 'SPECIAL AMMO & VESTS',
    paragraphs: [
        'Special Ammo: Armor-piercing rounds ignore light armor but deal -5 damage to unarmored targets. Hollow-points deal +5 damage to unarmored targets but are stopped completely by bulletproof vests.',
        'Bulletproof Vests: Light vests reduce firearms damage by 10 points. Heavy tactical vests reduce firearms damage by 20 points and turn firearms damage into hand-to-hand damage (sum of dice).',
    ],
}

export const MELEE_DAMAGE_RULES = {
    header: 'HAND-TO-HAND DAMAGE',
    paragraphs: [
        'Hand-to-hand combat is less immediately lethal than firearms. Damage is usually equal to the sum of the digits of your d100 roll (e.g., a roll of 42 deals 4 + 2 = 6 damage), plus any weapon modifier.',
    ],
}

export const COMBAT_OPTIONS = {
    header: 'COMBAT OPTIONS',
    paragraphs: [
        'Disarming Attacks: You roll Struggle with a -20% penalty. Success disarms the opponent.',
        'Multiple Attacks: You can attack multiple times with a cumulative -30% penalty on each attack.',
        'Throwing People: On a successful Struggle roll, you can throw an opponent. They suffer sum of dice in damage and are knocked prone.',
        'Throwing Objects: Improvised weapons (bottles, chairs) deal sum of dice +2 damage.',
        'Knife Attacks: Knives are terrifying. They ignore light clothing armor and deal sum +5 damage.',
        'Sucker Attacks: A surprise attack from behind gets a +30% bonus and deals double damage.',
        "Cherry Attacks: If you roll a matched success (doubles under your skill), you trigger a 'Cherry'--a special combat maneuver.",
    ],
    cherriesHeader: 'SAMPLE CHERRIES',
    cherries: [
        {
            title: 'Brain Salad',
            description: 'Headshot, deals maximum caliber damage.',
        },
        {
            title: 'Knee-Capper',
            description: 'Knocks target prone, reduces Speed by half.',
        },
        {
            title: 'Disarm',
            description: 'Automatically disarms target while dealing damage.',
        },
        {
            title: 'Winded',
            description:
                'Knocks the wind out of the target; they lose their next turn.',
        },
    ],
}

export const CRIT_KILLS_RULES = {
    header: 'EXPLAINING CRIT KILLS',
    paragraphs: [
        'A Critical Success (01) on an attack indicates an instantly fatal or incapacitating blow. The target is out of the fight immediately--either dead, unconscious, or completely disabled.',
        'A Critical Failure (100) means you accidentally shoot an ally, drop your weapon, or jam the weapon mechanism.',
    ],
}

export const EXOTIC_DAMAGE_RULES = {
    header: 'EXOTIC DAMAGE',
    paragraphs: [
        'Pointblanking: Shooting someone at point-blank range (pressed against their body) is automatically successful and deals maximum damage. No roll is required unless the target is actively struggling to prevent it.',
        'Drowning & Strangling: Each turn spent suffocating deals 10 damage. Once Wound Points reach 0, you must succeed on a Body check each turn or die.',
        'Car Wrecks: Crashing a car deals damage based on speed: 10 damage for slow speed, 30 damage for medium speed, 60+ damage for high speed.',
        'Falling: Falling deals 10 damage per story (10 feet) fallen. Armor does not protect against falling damage.',
    ],
}

export const NON_COMBAT_ACTIONS = {
    header: 'NON-COMBAT ACTIONS',
    paragraphs: [
        'During a combat turn, you can perform non-combat actions like picking a lock, reloading a gun, or looking for an exit. These require a roll against the appropriate skill and take your entire turn.',
    ],
}

export const WOUNDS_AND_HEALING = {
    header: 'WOUNDS AND HEALING',
    paragraphs: [
        'Wound Penalties: When your Wound Points drop below 20, you suffer a -10% penalty to all actions. When they drop below 10, the penalty increases to -20%.',
        'Healing a Minor Injury: Minor injuries (scratches, bruises, up to 15 damage) heal at a rate of 1 Wound Point per day of rest.',
        'Healing a Major Injury: Major injuries (gunshots, deep stabs, over 15 damage) require medical attention (First Aid or Medicine check) to stop internal bleeding. Once stabilized, they heal at a rate of 2 Wound Points per week.',
        'Convalescence: Complete bed rest doubles healing speed. Poor conditions or exertion stops healing and may cause wounds to reopen.',
        'Permanent Damage: If you suffer a critical injury or go below 0 Wound Points (and survive), the GM may rule you suffer a permanent scar, limp, or loss of an attribute point.',
    ],
}

export const CAR_CHASES = {
    header: 'CAR CHASES',
    paragraphs: [
        "Car chases use a bidding system called 'The Chase'. The pursuer and the driver make opposed Drive rolls. The driver can bid speed, taking risks to increase the difficulty of the chase. Successes determine whether the pursuer closes the gap or the driver escapes.",
    ],
}

export const SOMETHING_TO_THINK_ABOUT = {
    header: 'SOMETHING TO THINK ABOUT',
    paragraphs: [
        'Combat in Unknown Armies is not a sport. It is violent, messy, and traumatizing. Every time you pull a trigger or swing a blade, you are risking your life, your freedom, and your sanity. If you can find another way out, take it.',
        '"The rules of gun safety are: 1. A gun is always loaded. 2. Never point a gun at anything you don\'t intend to kill. 3. Keep your finger off the trigger until you are ready to fire. 4. Know your target and what\'s behind it. 5. If you fire, you are responsible for where that bullet lands."',
    ],
}
