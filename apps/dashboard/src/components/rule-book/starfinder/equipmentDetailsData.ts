/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WeaponProperty {
    name: string
    description: string
}

export interface CriticalEffect {
    name: string
    description: string
}

export interface EquipmentTableItem {
    name: string
    level: number | string
    price: number | string
    damage?: string
    critical?: string
    bulk: string
    special?: string
    range?: string
    capacity?: string
    usage?: string | number
    category?: string
}

export interface WeaponDescription {
    name: string
    text: string
}

export const EQUIPMENT_INTRO = {
    chapter: 7,
    title: 'EQUIPMENT',
    book: 'Core Rulebook',
    introText:
        "It's a dangerous galaxy, and a smart explorer knows that the difference between success and failure--or even life and death--may be the equipment you have at the ready. This chapter presents all sorts of different equipment, from weapons and armor to adventuring gear for scouting new worlds. Yet not everything in this chapter is a purely technological wonder, and many of the items included here are the products of spellcasting artisans or are a blending of magic and advanced science.",

    currency: {
        title: 'CURRENCY',
        paragraphs: [
            "Many worlds still retain coins or other forms of physical money from the time before the Pact, and they may occasionally use them for local trade. However, the standard unit of currency in the Pact Worlds (and the Starfinder RPG rules) is the credit. All interplanetary business is conducted in standardized credits, thanks to their backing and regulation through the Pact Worlds government and the church of Abadar. Converting a world's economy to the credit standard is a requirement of joining the Pact Worlds, and even worlds far outside the Pact's official jurisdiction often prefer to use them, since they are so universally carried and understood.",
            'Credits are a combination of digital and physical currency. Most individuals and corporations in Starfinder store their funds digitally in accounts with major banking houses, protected by the strongest spells and encryption money can buy. Yet the price of such security is high: accessing these funds requires jumping through significant hoops, and official transactions between accounts must be transparent to government and banking officials, making true privacy impossible.',
        ],
    },

    credsticks: {
        title: 'CREDSTICKS',
        paragraphs: [
            'Fortunately, the widespread use of the credstick circumvents issues related to spending and storing currency. Flat and roughly the size of a human finger, ranging from cheap and disposable to elaborate works of art, credsticks are a convenient way to carry and spend money. When an individual wants to load money onto a credstick, she visits an automated bank kiosk and goes through the security procedures required to place a set amount of currency on the unit. The specifics of these procedures are up to the GM, but they might include retinal scans, fingerprinting, gene reading, or some form of magical identification.',
            "Once loaded onto the credstick, the funds become completely anonymous, and the owner can dole out any amount to other credsticks wirelessly--sometimes, it's easiest for owners to simply hand over the credstick itself and acquire a new one later. In addition to allowing individuals to make purchases anonymously, credsticks also provide users with peace of mind--they help keep identity theft rare and difficult, and the pickpocket who nabs your credstick gains access only to whatever funds were left on it, not your entire net worth.",
            "Individuals in the Pact Worlds sometimes receive money via direct account transfers, particularly if they're being employed by reputable organizations, but most everyday purchases are made with credsticks, and nearly all black-market or confidential transactions use them. While credsticks can theoretically hold any amount, most people opt to carry smaller denominations--sticks holding only a few tens or hundreds of credits--so as not to tempt fate. As such, criminal deals often involve sacks full of credsticks with small denominations, to raise less suspicion. Only those looking to flaunt their wealth use luxury credsticks like the infamous Abadar Black stick, known throughout the Pact Worlds for its built-in secure link to an unlimited line of credit.",
            'In most technologically advanced urban areas, no one bothers to track fractions of credits, and few things cost a fraction of a credit. Mass production makes it cheaper to sell entire suits of clothing, prebundled into 1-credit packages, than to sell individual items worth less than a credit each. However, some credsticks are designed to allow fractional credit purchases.',
            "As a GM, assume that most individuals in civilized areas carry only enough credstick funds on them to make it through a week or two of expenses, and that even those who store all their funds physically keep most of it hidden somewhere safe. While credsticks make it physically possible for a character to carry a near limitless amount of money on them, you don't want your PCs to retire just because they found a vanquished enemy's life savings in his pocket!",
        ],
    },

    sellingEquipment: {
        title: 'SELLING EQUIPMENT',
        text: "In general, you can sell equipment of any type anywhere you could buy the same equipment. Since any equipment sold by PCs comes without the guarantees and reputation of major merchants and producers (and may be broken, cursed, defective, or stolen), in general PCs can sell equipment for only 10% of its purchase price. A GM may change this based on the spare credits of a community, market conditions, or the factors an adventure dictates. Trade goods (see page 232) are the exception to this, since they are considered more universal, more easily checked for defects, and less traceable (and thus less likely to cause issues if they are of a questionable provenance). Trade goods can generally be sold for 100% of their purchase price, and in some cases can be used as money themselves (subject to the GM's discretion).",
    },

    characterWealth: {
        title: 'CHARACTER WEALTH',
        text: "Although a character's personal wealth is entirely up to how much how much the GM wants to make available during her adventures, this book provides guidelines on the thresholds of wealth for which the game is most optimized. For more about character wealth, see Gaining Wealth and Table 11-5: Character Wealth by Level on page 391.",
    },

    carryingCapacity: {
        title: 'CARRYING CAPACITY',
        text: "These carrying capacity rules determine how much your character's equipment slows you down. Carrying capacity is based on the bulk of items, which accounts for both their weight and their unwieldiness.",
        itemBulk: {
            title: 'Item Bulk',
            text: 'Each item in this chapter has a representation of its bulk, which is a number, the letter "L" if it has light bulk, or a dash ("-") if it has negligible bulk. For example, a gyrojet rifle has 2 bulk, a tactical knife has light bulk, and a ring of sustenance has negligible bulk. Every 10 items that have light bulk count as 1 bulk, and fractions don\'t count--so 10 items with light bulk have a total of 1 bulk, and 19 such items also have a total of 1 bulk. Items that have negligible bulk count toward your bulk limit only if the GM determines that you are carrying an unreasonable number of them. Add together the numerical bulk values of all items you are wearing and carrying to determine the total amount of bulk you are carrying.',
        },
        bulkLimits: {
            title: 'Bulk Limits',
            text: "You can carry an amount of bulk up to half your Strength score without difficulty. If you carry more than that, you gain the encumbered condition, as described below, until the amount of bulk you carry becomes less than or equal to half your Strength score. You can't voluntarily wear or hold an amount of bulk that is greater than your Strength score. If you are forced to do so (due to changing gravity, for example), you gain the overburdened condition, as described below, until the bulk you carry becomes less than or equal to your Strength score. If you are wearing armor, use the worse penalty (from armor or bulk) for speed adjustments and skill checks. The penalties do not stack.",
        },
        encumbered: {
            title: 'Encumbered',
            text: 'While encumbered, you reduce each of your movement speeds by 10 feet, reduce your maximum Dexterity bonus to AC to +2, and take a -5 penalty to Strength- and Dexterity-based checks.',
        },
        overburdened: {
            title: 'Overburdened',
            text: 'If you have the overburdened condition, you reduce each of your movement speeds to 5 feet, reduce your maximum Dexterity bonus to AC to +0, and take a -5 penalty to Strength- and Dexterity-based checks.',
        },
        estimatingBulk: {
            title: 'Estimating Bulk',
            text: 'As a general rule, an item that weighs around 5 to 10 pounds is 1 bulk (and every multiple of 10 is an additional bulk), an item weighing a few ounces is negligible, and anything in between is light. An awkward or unwieldy item might have a higher bulk.',
        },
    },

    itemLevel: {
        title: 'ITEM LEVEL',
        paragraphs: [
            'In Starfinder, all armor, equipment, and weapons (whether magic, technological, or hybrid) are assigned an item level. While characters can utilize items of any level, Game Masters should keep in mind that allowing characters access to items far above their current level may imbalance the game.',
            "An object's item level represents the scarcity and value of the technology and/or magic employed in its construction--higher-level items generally incorporate more advanced technology or mystical forces. An object's item level also determines its hardness and Hit Points (see Breaking Objects on page 409) and is an indicator of the level at which a character should typically expect to both have access to the item and be able to craft it (see Crafting Equipment and Magic Items on page 235).",
            "Item level also helps convey the fact that buying equipment is more involved than just placing an order. Even finding the items you desire isn't always easy, and those who have access to things such as powerful weapons and armor tend to deal only with people they trust. Legitimate vendors don't want to get reputations for selling hardware to pirates or criminals, and even criminal networks must be careful with whom they do business.",
            'Rather than meticulously track every arms dealer, contact, guild, and license a character has access to, the game assumes that in typical settlements you can find and purchase anything with an item level no greater than your character level + 1, and at major settlements items up to your character level + 2. The GM can restrict access to some items (even those of an appropriate level) or make items of a higher level available for purchase (possibly at a greatly increased price or in return for a favor done for the seller).',
        ],
    },

    magicAndTechnology: {
        title: 'MAGIC AND TECHNOLOGY',
        text: 'A number of abilities and effects specifically target equipment that utilizes technology or magic. All weapons and armor are assumed to be technological in nature unless they have the analog special property (see page 180). Other equipment is listed as being magic, technological, or a hybrid of both (making it subject to effects that target either kind of item). Armor upgrades (see page 204) and weapon fusions (see page 191) note whether they are magic, technological, or a hybrid. If a magic fusion or upgrade is added to a technological item, that item becomes a hybrid item.',
    },
}

export const WEAPONS_RULES = {
    intro: "An adventurer's weapon can be all that stands between them and death. Weapons primarily deal damage, and some have additional special properties. Some weapons also cause specific critical hit effects, which are listed in the weapon tables and described beginning on page 182. See Critical Hits on page 245 for information.",

    holdingAndWielding: {
        title: 'HOLDING AND WIELDING WEAPONS',
        paragraphs: [
            'Melee weapons are categorized by how many hands are required to properly wield them. For ranged weapons, all small arms require one hand, longarms and heavy weapons require two hands, and special weapons are categorized by the number of hands required to wield them.',
            "You can attack with a weapon (or threaten an area with it, for all melee weapons except unarmed strikes) only if you are wielding it with the correct number of hands. When the rules refer to wielding a weapon, it means you are holding a weapon with the correct number of hands and can thus make attacks with it. For example, if you are holding a small arm in your hand, you are considered to be wielding the weapon. If you are carrying a longarm in one hand or wearing a holstered weapon, you are not wielding it. You can carry a two-handed weapon in one hand, but you can't make an attack with it while doing so.",
            "Changing how you hold a weapon is a swift action. You are only considered to have as many hands as your race has actual functional hands or similar appendages (two for most races, but four in the case of kasathas and some other characters). Even if you could hold two weapons in the same hand, you can't use the hand to wield both weapons. For example, a human with a power battleglove on one hand can still make ranged attacks with a longarm, but he can't make melee attacks (and thus does not threaten any spaces) while doing so. As a swift action, the human can switch to hold his longarm with only one hand, allowing him to make attacks with the battleglove, but while doing so he can't make longarm attacks.",
        ],
    },

    weaponSizes: {
        title: 'Weapon Sizes',
        text: 'Weapons are built to be easily held and used by both Small and Medium creatures. Weapons can be built for use by smaller creatures but generally cost twice as much (since they require special miniaturization technology). Weapons can also be built for use by larger creatures with no increase in price. A Small or Medium creature trying to use a weapon built for a creature that is Tiny or Large suffers a -4 penalty to attack rolls. Weapons designed for creatures Diminutive or smaller, or Huge or larger, generally cannot be effectively used by Small or Medium creatures.',
    },

    ammunition: {
        title: 'AMMUNITION',
        text: "Weapons often employ electrical charges (typically stored in batteries), cartridges of ammunition, or individual missiles. A weapon's capacity measures what size battery it uses or the number of cartridges it can hold, and its usage is how much ammunition it uses with each attack. You can use launchers to fire their corresponding missiles, which must be loaded individually. Reloading a weapon or inserting a new battery (including ejecting a spent cartridge or battery if necessary) takes a move action.",
    },

    cartridges: {
        title: 'Cartridges',
        text: "This type of ammunition includes bullets (often called rounds or shells), bolts, darts, mini-rockets, pellets, and other physical projectiles with any necessary casing and propellant. Cartridges are typically either contained in a multi-cartridge magazine or loaded into the weapon individually; a weapon is assumed to come with enough magazines that you can load spare ones for reloading the weapon in battle. If you buy more cartridges than can be held in a single magazine of your weapon, the purchase includes additional magazines of the same capacity, up to the number needed to fit all your cartridges into magazines. The same rules apply to petrol for flame weapons. Rounds are standardized by weapon type. For example, small arms all use the same size of round, but you can't use a small arm round in a longarm. Most projectile weapons fire one cartridge per attack unless they have special firing modes that shoot multiple cartridges in a short time.",
    },

    charges: {
        title: 'Charges',
        text: "This ammunition powers energy or projectile weapons using charges stored in batteries. Since each energy weapon varies in intensity, stronger weapons use up more charges per shot. You can restore a weapon's charges by attaching it to a generator or a recharging station (see Professional Services on page 234) and thereby recharging its battery, or by swapping out its battery for another fully charged battery. Recharging a weapon's battery from a generator takes 1 minute per charge restored, and using a recharging station takes 1 round per charge, but swapping out a battery takes only a move action. Most batteries can hold 20 charges, but some high-capacity versions made of rare materials can hold more (see Table 7-9: Ammunition).",
    },

    missiles: {
        title: 'Missiles',
        text: 'This special ammunition is loaded and fired one at a time, and it includes arrows and explosive rounds fired from launchers. Some weapons that fire missiles have the quick reload special property, allowing you to draw the ammunition and fire it as part of your attack or attacks. Attacks with missile weapons often have the explode special property.',
    },

    improvisedWeapons: {
        title: 'IMPROVISED WEAPONS',
        text: "If you're using an object that wasn't meant to be used as a weapon, treat it as a club. You don't add your Weapon Specialization bonus damage (if any) when attacking with an improvised weapon. At the GM's discretion, the object might deal a different type of damage or not be treated as archaic, and in rare cases a GM might decide a nonweapon functions as a specific weapon (such as an industrial grinder functioning as a fangblade). In such cases, attacks with the weapon take a -4 penalty to the attack roll because of the awkward nature of attacking with something designed for another purpose.",
    },

    targetingArmorClass: {
        title: 'TARGETING ARMOR CLASS',
        text: "Whether you compare an attack roll to the target's Energy Armor Class (EAC) or Kinetic Armor Class (KAC) depends on the type of damage the weapon deals. In rare cases, a weapon's damage type can be magically altered with weapon fusions, but this never changes whether a weapon targets EAC or KAC. If the weapon deals only energy damage, the attack targets EAC. Energy damage generally includes acid, cold, electricity, fire, and sonic damage. If the weapon deals only kinetic damage, or if it deals both energy and kinetic damage, the attack targets KAC. Kinetic damage generally comes from attacks that deal bludgeoning, piercing, or slashing damage.",
    },

    weaponDamage: {
        title: 'WEAPON DAMAGE',
        text: "The energy and kinetic damage types are described below, including the abbreviations for each that appear in the weapon tables in this chapter. Weapons that deal multiple types of damage have an ampersand between the types (such as 'B & E' for a weapon that deals bludgeoning and electricity damage). For such weapons, half the damage dealt is one type, and half is the other (if the damage done is an odd number, select one damage type to round up, rounding down the other damage type normally).",
    },

    energyDamage: {
        title: 'Energy Damage',
        terms: [
            {
                name: 'Acid (A)',
                text: 'Damage dealt by corrosive substances and effects.',
            },
            {
                name: 'Cold (C)',
                text: 'Damage dealt by ice and cryogenic energy.',
            },
            {
                name: 'Electricity (E)',
                text: 'Damage dealt by lightning and other electric shocks.',
            },
            {
                name: 'Fire (F)',
                text: 'Damage dealt by flames, lasers, and extreme heat.',
            },
            {
                name: 'Sonic (So)',
                text: 'Damage dealt by loud noise or damaging frequencies.',
            },
        ],
    },

    kineticDamage: {
        title: 'Kinetic Damage',
        terms: [
            { name: 'Bludgeoning (B)', text: 'Damage from blunt force.' },
            {
                name: 'Piercing (P)',
                text: 'Damage from spikes, bullets, and punctures.',
            },
            {
                name: 'Slashing (S)',
                text: 'Damage from blades, claws, and sharp edges.',
            },
        ],
    },

    weaponTypesIntro: {
        title: 'WEAPON TYPES',
        text: 'The weapons on the following tables are grouped into types, and they are further divided into categories within each type. Most weapons belong to both a weapon type and a weapon category. For example, a zero pistol is both a small arm and a cryo weapon.',
    },

    heavyWeaponsMinStrength: {
        title: 'HEAVY WEAPONS MINIMUM STR',
        text: 'Heavy weapons are military-grade, high-damage weapons that require specialized training to use. Heavy weapons are difficult to hold steadily and aim accurately, and they thus require a minimum Strength score to use to their full potential. Heavy weapons must be held and operated with two hands, and they require a battery or ammunition of the proper size and type to function. The minimum Strength score is 12 for 1st- through 10th-level heavy weapons and 14 for 11th-level and higher heavy weapons. A character using a heavy weapon without the appropriate minimum Strength takes a -2 penalty to attack rolls with that weapon.',
    },

    solarianWeaponCrystals: {
        title: 'SOLARIAN WEAPON CRYSTALS',
        paragraphs: [
            "A solarian weapon crystal adds damage to a solarian's solar weapon. The solarian can place the crystal inside his mote as a standard action. While within a mote, a crystal applies its effects any time that mote is in a solar weapon form. A crystal within a mote can't be interacted with in any way other than via abilities that specifically target a mote. The solarian can remove the crystal from his mote as a standard action, and the crystal falls loose if the mote is deactivated in any way. A solarian can't have more than one crystal in his mote at a given time.",
            "A solarian weapon crystal doesn't give a solarian the option to create a solar weapon if he did not choose that option for his solar manifestation. Most weapon crystals increase the amount of damage attacks with the solar weapon deal. This increased damage is normally the same type of damage the solarian weapon deals (typically bludgeoning, piercing, or slashing). If a solarian crystal's damage entry lists an abbreviation after the damage, however, the additional damage the solar weapon deals is of the indicated type.",
            "Even if a solarian weapon crystal's extra damage is a type of energy damage, attacks with the solar weapon still target KAC, not EAC. If a solarian crystal lists a critical effect, that critical effect applies to any critical hit the solar weapon makes while the solarian crystal is within the solarian's mote.",
            'For example, a solarian with a minor photon crystal and a base solar weapon damage of 2d6 deals 2d6 bludgeoning, piercing, or slashing damage, plus 1d6 fire damage, on a hit with his solar weapon.',
            'A solarian weapon crystal is a hybrid item that blends magic and technology. When a weapon crystal is within a mote and the solarian uses the mote in solar weapon form, the solar weapon is considered magic for the purpose of overcoming damage reduction.',
            "Broken Solarian Crystals: If a solarian weapon crystal with the broken condition is inside a solarian's solar mote, the solarian takes a -2 penalty to attack and damage rolls with the solar weapon, and the solar weapon can't deal extra critical effects. Both effects last until the crystal is repaired. As hybrid items, solarian crystals can be repaired using the make whole or mending spells, or with the Engineering or Mysticism skills.",
        ],
    },

    readingWeaponTables: {
        title: 'READING WEAPON TABLES',
        bullets: [
            "Level: The weapon or ammunition's item level.",
            'Price: The typical market price of the weapon or ammunition.',
            "Damage: The amount of damage you roll when you hit with the weapon is listed here, along with an abbreviation for the damage type. For multiple types, 'B & E' means half of each, rounding up/down accordingly.",
            'Range: The range increment of a ranged weapon.',
            "Critical: On a critical hit, a weapon's damage is rolled twice. This list shows extra effects.",
            "Capacity: A weapon's capacity measures the largest-capacity battery it can hold, number of rounds, shells, or petrol cartridges.",
            'Usage: This listing shows how much ammunition is consumed with each attack.',
            'Bulk: The bulk of the item.',
            'Special: Any special properties of the weapon or ammunition.',
        ],
    },

    criticalHitDcs: {
        title: 'WEAPON SPECIAL PROPERTY AND CRITICAL HIT DCS',
        text: "Some weapons that explode or cause critical hit effects allow the target to attempt a saving throw. The DC of such a saving throw is typically equal to 10 + half the weapon's item level + one of your ability modifiers. Unless stated otherwise, the ability modifier corresponds to the ability score you'd normally use to make an attack with that weapon (Dexterity for a ranged or thrown weapon, and Strength for a melee weapon). Any penalty you would normally take to your weapon attack roll also applies to this DC, including penalties from the weapon's range increment.",
    },
}

export const WEAPON_SPECIAL_PROPERTIES: WeaponProperty[] = [
    {
        name: 'Analog',
        description:
            'This weapon does not use any advanced electronics, computer systems, or electrical power sources. It is immune to abilities that target technology.',
    },
    {
        name: 'Archaic',
        description:
            'This weapon deals 5 fewer damage unless the target is wearing no armor or archaic armor. Archaic weapons are made of primitive materials such as wood or common steel.',
    },
    {
        name: 'Automatic',
        description:
            "Can fire in fully automatic mode. When you make a full attack in automatic mode, you can attack in a cone with a range of half the weapon's range increment, using all remaining ammunition. Roll one attack against each target in the cone, starting with the closest. Automatic attacks take full-attack penalties and cannot score critical hits. Each target uses up 2 shots worth of ammo.",
    },
    {
        name: 'Blast',
        description:
            'Fires in a cone that extends to its first range increment. Cannot target beyond that. Roll one attack with a -2 penalty against each target in the cone (closest first). Roll damage only once. Critical damage/effects are applied only once and hit everyone criticalled. Ignores concealment.',
    },
    {
        name: 'Block',
        description:
            'Only melee weapons can have this. On a successful strike, you gain a +1 enhancement bonus to AC for 1 round against melee attacks from that target.',
    },
    {
        name: 'Boost',
        description:
            'Move action to charge the weapon, increasing damage on the next attack by the listed amount. Expends charges equal to usage value. Multiplied on critical.',
    },
    {
        name: 'Bright',
        description:
            'Attacks illuminate the area within 20 feet of you and the target for 1 round, increasing light by one step (max normal).',
    },
    {
        name: 'Disarm',
        description:
            'Gain a +2 bonus to attack rolls when attempting a disarm combat maneuver.',
    },
    {
        name: 'Entangle',
        description:
            'Creatures hit become entangled until they escape with Acrobatics (DC = 10 + weapon level + Dex mod) or Strength (DC = 15 + weapon level + Dex mod) as a move action.',
    },
    {
        name: 'Explode',
        description:
            'Lists damage, type, radius, and effect. Aim at a grid intersection. All within radius take damage (Reflex save for half). Special effects are negated on a successful save.',
    },
    {
        name: 'Injection',
        description:
            'Can be filled with a drug, injury poison, or medicinal compound. Automatically injects on successful attack. Refilling is a move action.',
    },
    {
        name: 'Line',
        description:
            'Fires in a straight line, comparing attack roll against AC of all in line within range. Roll damage once. Stops if it fails to damage an obstacle or creature. Critical hits apply to first target only.',
    },
    {
        name: 'Nonlethal',
        description: 'Deals nonlethal damage instead of lethal.',
    },
    {
        name: 'Operative',
        description:
            'Operatives can use trick attack with this weapon. Any character can use Dexterity modifier instead of Strength for melee attack rolls.',
    },
    {
        name: 'Penetrating',
        description:
            "Ignores an amount of hardness equal to the weapon's level.",
    },
    {
        name: 'Powered',
        description:
            'Melee weapons with internal batteries. Capacity and usage are for 1 minute of operation (using less expends 1 full usage). Deactivates after 1 minute. Functions as an improvised weapon if unpowered.',
    },
    {
        name: 'Quick Reload',
        description:
            'You can reload this weapon as part of the same action as firing it, instead of taking a move action.',
    },
    {
        name: 'Reach',
        description:
            'Only melee weapons. Gives 10 feet of reach for attacks with that weapon.',
    },
    {
        name: 'Sniper',
        description:
            'Can fire accurately at very long ranges if aimed as a move action first on your turn, using the sniper range increment instead of the normal one.',
    },
    {
        name: 'Stun',
        description:
            'Can set to stun mode as a move action, dealing nonlethal damage.',
    },
    {
        name: 'Thrown',
        description:
            'Thrown ranged/melee weapon. Apply Strength mod to damage. Must recover the weapon after throwing.',
    },
    {
        name: 'Trip',
        description:
            'Gain a +2 bonus to attack rolls when attempting a trip combat maneuver.',
    },
    {
        name: 'Unwieldy',
        description:
            'Cannot use as part of a full attack or make multiple attacks. Cannot use for attacks of opportunity, and can attack only once per round.',
    },
]

export const CRITICAL_HIT_EFFECTS: CriticalEffect[] = [
    {
        name: 'Arc',
        description:
            'Electricity leaps to a second target within 10 feet of the original target. The secondary target takes the damage listed (not multiplied by the critical).',
    },
    {
        name: 'Bleed',
        description:
            'The target gains the bleeding condition (deals damage each turn until healed).',
    },
    {
        name: 'Burn',
        description:
            'The target gains the burning condition (deals fire damage each turn and catches fire).',
    },
    {
        name: 'Corrode',
        description:
            'Target takes acid damage equal to the amount listed. Functions as burning but with acid.',
    },
    {
        name: 'Deafen',
        description:
            'Succeed at a Fortitude save or be deafened for 1d4 minutes.',
    },
    {
        name: 'Injection DC +2',
        description:
            'If used to deliver poison or drug, save DC increases by 2 on a critical hit.',
    },
    { name: 'Knockdown', description: 'The target is knocked prone.' },
    {
        name: 'Severe Wound',
        description:
            'Roll twice on Table 7-11: Wounding Weapons and choose your desired result.',
    },
    {
        name: 'Staggered',
        description: 'Succeed at a Fortitude save or be staggered for 1 round.',
    },
    {
        name: 'Stunned',
        description: 'Succeed at a Fortitude save or be stunned for 1 round.',
    },
    {
        name: 'Wound',
        description:
            'Roll on Table 7-11: Wounding Weapons. Target must succeed at a save or suffer the effect.',
    },
]

export const TABLE_7_11_WOUNDING: {
    roll: string
    location: string
    save: string
    effect: string
}[] = [
    { roll: '1-10', location: 'General', save: '--', effect: 'Bleed 1d6' },
    {
        roll: '11-13',
        location: 'Eye (sensory)',
        save: 'Ref',
        effect: 'Lost eye, -2 Perception',
    },
    {
        roll: '14-15',
        location: 'Leg (mobility)',
        save: 'Fort',
        effect: 'Severed limb, -10 land speed',
    },
    {
        roll: '16-17',
        location: 'Arm (manipulation)',
        save: 'Ref',
        effect: 'Severed limb, lose a hand',
    },
    {
        roll: '18-19',
        location: 'Vital organ',
        save: 'Fort',
        effect: '1d4 Con damage',
    },
    { roll: '20', location: 'Brain', save: 'Fort', effect: 'Stunned 1 round' },
]

// Table 7-1
export const BASIC_MELEE_WEAPONS: EquipmentTableItem[] = [
    {
        name: 'Unarmed strike',
        level: '--',
        price: '--',
        damage: '1d3 B',
        critical: '--',
        bulk: '--',
        special: 'Archaic, nonlethal',
        category: 'Uncategorized',
    },
    {
        name: 'Club',
        level: 0,
        price: '--',
        damage: '1d6 B',
        critical: '--',
        bulk: 'L',
        special: 'Analog, archaic',
        category: 'Uncategorized',
    },
    {
        name: 'Baton, tactical',
        level: 1,
        price: 90,
        damage: '1d4 B',
        critical: '--',
        bulk: 'L',
        special: 'Analog, operative',
        category: 'Uncategorized',
    },
    {
        name: 'Battleglove, cestus',
        level: 1,
        price: 100,
        damage: '1d4 B',
        critical: '--',
        bulk: 'L',
        special: 'Analog',
        category: 'Uncategorized',
    },
    {
        name: 'Knife, survival',
        level: 1,
        price: 95,
        damage: '1d4 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog, operative',
        category: 'Uncategorized',
    },
    {
        name: 'Dueling sword, tactical',
        level: 2,
        price: 475,
        damage: '1d6 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog',
        category: 'Uncategorized',
    },
    {
        name: 'Knife, tactical',
        level: 7,
        price: 6000,
        damage: '2d4 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog, operative',
        category: 'Uncategorized',
    },
    {
        name: 'Dueling sword, buzzblade',
        level: 8,
        price: 9500,
        damage: '2d6 S',
        critical: '--',
        bulk: 'L',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Uncategorized',
    },
    {
        name: 'Incapacitator',
        level: 9,
        price: 14200,
        damage: '3d4 B',
        critical: 'Staggered',
        bulk: 'L',
        special: 'Nonlethal, operative, powered (capacity 20, usage 2)',
        category: 'Uncategorized',
    },
    {
        name: 'Battleglove, power',
        level: 10,
        price: 16100,
        damage: '2d8 B',
        critical: '--',
        bulk: 'L',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Uncategorized',
    },
    {
        name: 'Dueling sword, ultrathin',
        level: 11,
        price: 26000,
        damage: '3d6 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog',
        category: 'Uncategorized',
    },
    {
        name: 'Dagger, ultrathin',
        level: 12,
        price: 32800,
        damage: '4d4 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog, operative',
        category: 'Uncategorized',
    },
    {
        name: 'Battleglove, nova',
        level: 13,
        price: 52500,
        damage: '3d10 B',
        critical: '--',
        bulk: 'L',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Uncategorized',
    },
    {
        name: 'Dagger, zero-edge',
        level: 14,
        price: 64400,
        damage: '6d4 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog, operative',
        category: 'Uncategorized',
    },
    {
        name: 'Dueling sword, ripper',
        level: 15,
        price: 109250,
        damage: '7d6 S',
        critical: '--',
        bulk: 'L',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Uncategorized',
    },
    {
        name: 'Peacemaker',
        level: 16,
        price: 185300,
        damage: '6d6 B',
        critical: 'Knockdown',
        bulk: 'L',
        special: 'Operative, powered (capacity 20, usage 2), stun',
        category: 'Uncategorized',
    },
    {
        name: 'Battleglove, gravity',
        level: 17,
        price: 214850,
        damage: '5d10 B',
        critical: '--',
        bulk: 'L',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Uncategorized',
    },
    {
        name: 'Dagger, molecular rift',
        level: 17,
        price: 275000,
        damage: '10d4 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog, operative',
        category: 'Uncategorized',
    },
    {
        name: 'Dueling sword, molecular rift',
        level: 18,
        price: 331200,
        damage: '10d6 S',
        critical: '--',
        bulk: 'L',
        special: 'Analog',
        category: 'Uncategorized',
    },
    {
        name: 'Baton, advanced',
        level: 19,
        price: 540000,
        damage: '8d6 B',
        critical: '--',
        bulk: 'L',
        special: 'Operative, powered (capacity 20, usage 1)',
        category: 'Uncategorized',
    },
    // Two-Handed Basic Melee
    {
        name: 'Spear, tactical',
        level: 1,
        price: 375,
        damage: '1d6 P',
        critical: '--',
        bulk: '1',
        special: 'Analog, block, thrown (20 ft.)',
        category: 'Two-Handed',
    },
    {
        name: 'Staff, battle',
        level: 1,
        price: 80,
        damage: '1d4 B',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Analog, block',
        category: 'Two-Handed',
    },
    {
        name: 'Staff, carbon',
        level: 7,
        price: 6150,
        damage: '1d8 B',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Analog, block',
        category: 'Two-Handed',
    },
    {
        name: 'Spear, sentinel',
        level: 8,
        price: 10000,
        damage: '2d6 P',
        critical: '--',
        bulk: '1',
        special: 'Analog, block, thrown (20 ft.)',
        category: 'Two-Handed',
    },
    {
        name: 'Spear, buzzblade',
        level: 11,
        price: 22650,
        damage: '3d6 P',
        critical: '--',
        bulk: '1',
        special: 'Block, powered (capacity 40, usage 2), thrown (20 ft.)',
        category: 'Two-Handed',
    },
    {
        name: 'Spear, zero-edge',
        level: 15,
        price: 107350,
        damage: '7d6 P',
        critical: '--',
        bulk: '1',
        special: 'Analog, block, thrown (20 ft.)',
        category: 'Two-Handed',
    },
    {
        name: 'Staff, hardlight',
        level: 18,
        price: 320800,
        damage: '8d8 B',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Analog, block',
        category: 'Two-Handed',
    },
    {
        name: 'Spear, gravity',
        level: 19,
        price: 552000,
        damage: '12d6 P',
        critical: '--',
        bulk: '1',
        special: 'Block, powered (capacity 40, usage 2), thrown (20 ft.)',
        category: 'Two-Handed',
    },
]

// Table 7-2
export const ADVANCED_MELEE_WEAPONS: EquipmentTableItem[] = [
    // FLAME (One-Handed)
    {
        name: 'Skyfire sword, tactical',
        level: 7,
        price: 6120,
        damage: '2d4 F',
        critical: 'Burn 1d8',
        bulk: '1',
        special: 'Powered (capacity 20, usage 2)',
        category: 'Flame',
    },
    {
        name: 'Skyfire sword, inferno',
        level: 17,
        price: 246000,
        damage: '7d8 F',
        critical: 'Burn 4d12',
        bulk: '1',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Flame',
    },
    // PLASMA (One-Handed)
    {
        name: 'Plasma sword, tactical',
        level: 9,
        price: 14550,
        damage: '2d8 E & F',
        critical: 'Severe wound',
        bulk: '1',
        special: 'Powered (capacity 20, usage 2)',
        category: 'Plasma',
    },
    {
        name: 'Plasma sword, red star',
        level: 13,
        price: 54300,
        damage: '4d8 E & F',
        critical: 'Severe wound',
        bulk: '1',
        special: 'Powered (capacity 40, usage 4)',
        category: 'Plasma',
    },
    {
        name: 'Plasma sword, yellow star',
        level: 15,
        price: 127000,
        damage: '5d8 E & F',
        critical: 'Severe wound',
        bulk: '1',
        special: 'Powered (capacity 40, usage 4)',
        category: 'Plasma',
    },
    {
        name: 'Plasma sword, white star',
        level: 18,
        price: 415600,
        damage: '8d8 E & F',
        critical: 'Severe wound',
        bulk: '1',
        special: 'Powered (capacity 40, usage 4)',
        category: 'Plasma',
    },
    {
        name: 'Plasma sword, blue star',
        level: 20,
        price: 920250,
        damage: '10d8 E & F',
        critical: 'Severe wound',
        bulk: '1',
        special: 'Powered (capacity 40, usage 4)',
        category: 'Plasma',
    },
    // SHOCK (One-Handed)
    {
        name: 'Shock truncheon, static',
        level: 8,
        price: 9150,
        damage: '1d12 E',
        critical: 'Arc 1d4',
        bulk: '1',
        special: 'Powered (capacity 20, usage 2), stun',
        category: 'Shock',
    },
    {
        name: 'Shock truncheon, aurora',
        level: 11,
        price: 23000,
        damage: '2d12 E',
        critical: 'Arc 2d4',
        bulk: '1',
        special: 'Powered (capacity 20, usage 2), stun',
        category: 'Shock',
    },
    {
        name: 'Shock truncheon, storm',
        level: 16,
        price: 80200,
        damage: '3d12 E',
        critical: 'Arc 3d4',
        bulk: '1',
        special: 'Powered (capacity 20, usage 2), stun',
        category: 'Shock',
    },
    {
        name: 'Shock truncheon, tempest',
        level: 19,
        price: 545000,
        damage: '6d12 E',
        critical: 'Arc 6d4',
        bulk: '1',
        special: 'Powered (capacity 40, usage 2), stun',
        category: 'Shock',
    },
    // SONIC (One-Handed)
    {
        name: 'Pulse gauntlet, thunderstrike',
        level: 2,
        price: 475,
        damage: '1d6 B & So',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Sonic',
    },
    {
        name: 'Pulse gauntlet, LFD',
        level: 7,
        price: 7340,
        damage: '2d6 B & So',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Sonic',
    },
    {
        name: 'Pulse gauntlet, HFD',
        level: 12,
        price: 31300,
        damage: '5d6 B & So',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Sonic',
    },
    {
        name: 'Pulse gauntlet, banshee',
        level: 16,
        price: 148200,
        damage: '10d6 B & So',
        critical: 'Knockdown',
        bulk: '1',
        special: 'Powered (capacity 20, usage 1)',
        category: 'Sonic',
    },
]

// Table 7-3
export const SMALL_ARMS: EquipmentTableItem[] = [
    // CRYO
    {
        name: 'Zero pistol, frostbite-class',
        level: 5,
        price: 3060,
        damage: '1d6 C',
        critical: 'Staggered',
        range: '60 ft.',
        capacity: '20 charges',
        usage: 1,
        bulk: 'L',
        special: '--',
        category: 'Cryo',
    },
    {
        name: 'Zero pistol, hailstorm-class',
        level: 10,
        price: 16900,
        damage: '2d6 C',
        critical: 'Staggered',
        range: '60 ft.',
        capacity: '40 charges',
        usage: 2,
        bulk: 'L',
        special: '--',
        category: 'Cryo',
    },
    {
        name: 'Zero pistol, blizzard-class',
        level: 15,
        price: 94500,
        damage: '4d6 C',
        critical: 'Staggered',
        range: '60 ft.',
        capacity: '40 charges',
        usage: 2,
        bulk: 'L',
        special: '--',
        category: 'Cryo',
    },
    {
        name: 'Zero pistol, avalanche-class',
        level: 19,
        price: 492905,
        damage: '6d6 C',
        critical: 'Staggered',
        range: '60 ft.',
        capacity: '80 charges',
        usage: 4,
        bulk: 'L',
        special: '--',
        category: 'Cryo',
    },
    // FLAME
    {
        name: 'Flare gun, survival',
        level: 1,
        price: 90,
        damage: '1d3 F',
        critical: 'Burn 1d6',
        range: '30 ft.',
        capacity: '1 flare',
        usage: 1,
        bulk: 'L',
        special: 'Analog, bright',
        category: 'Flame',
    },
    {
        name: 'Flame pistol',
        level: 2,
        price: 470,
        damage: '1d4 F',
        critical: 'Burn 1d4',
        range: '20 ft.',
        capacity: '20 petrol',
        usage: 4,
        bulk: 'L',
        special: 'Line, unwieldy',
        category: 'Flame',
    },
    // LASER
    {
        name: 'Laser pistol, azimuth',
        level: 1,
        price: 350,
        damage: '1d4 F',
        critical: 'Burn 1d4',
        range: '80 ft.',
        capacity: '20 charges',
        usage: 1,
        bulk: 'L',
        special: '--',
        category: 'Laser',
    },
    {
        name: 'Laser pistol, corona',
        level: 6,
        price: 4270,
        damage: '2d4 F',
        critical: 'Burn 1d4',
        range: '90 ft.',
        capacity: '20 charges',
        usage: 1,
        bulk: 'L',
        special: '--',
        category: 'Laser',
    },
    {
        name: 'Laser pistol, aphelion',
        level: 9,
        price: 14820,
        damage: '3d4 F',
        critical: 'Burn 1d4',
        range: '90 ft.',
        capacity: '40 charges',
        usage: 2,
        bulk: 'L',
        special: 'Boost 1d4',
        category: 'Laser',
    },
    {
        name: 'Laser pistol, perihelion',
        level: 12,
        price: 40200,
        damage: '4d4 F',
        critical: 'Burn 2d4',
        range: '90 ft.',
        capacity: '40 charges',
        usage: 2,
        bulk: 'L',
        special: '--',
        category: 'Laser',
    },
    {
        name: 'Laser pistol, parallax',
        level: 14,
        price: 82000,
        damage: '5d4 F',
        critical: 'Burn 3d4',
        range: '90 ft.',
        capacity: '80 charges',
        usage: 4,
        bulk: 'L',
        special: 'Boost 2d4',
        category: 'Laser',
    },
    {
        name: 'Laser pistol, zenith',
        level: 17,
        price: 245200,
        damage: '8d4 F',
        critical: 'Burn 4d4',
        range: '100 ft.',
        capacity: '80 charges',
        usage: 4,
        bulk: 'L',
        special: '--',
        category: 'Laser',
    },
    // PLASMA
    {
        name: 'Plasma pistol, red star',
        level: 7,
        price: 7200,
        damage: '1d8 E & F',
        critical: 'Burn 1d8',
        range: '20 ft.',
        capacity: '20 charges',
        usage: 4,
        bulk: 'L',
        special: 'Line, unwieldy',
        category: 'Plasma',
    },
    {
        name: 'Plasma pistol, yellow star',
        level: 12,
        price: 40300,
        damage: '2d8 E & F',
        critical: 'Burn 1d8',
        range: '25 ft.',
        capacity: '40 charges',
        usage: 8,
        bulk: 'L',
        special: 'Line, unwieldy',
        category: 'Plasma',
    },
    {
        name: 'Plasma pistol, white star',
        level: 15,
        price: 107500,
        damage: '3d8 E & F',
        critical: 'Burn 2d8',
        range: '30 ft.',
        capacity: '100 charges',
        usage: 20,
        bulk: 'L',
        special: 'Line, unwieldy',
        category: 'Plasma',
    },
    {
        name: 'Plasma pistol, blue star',
        level: 19,
        price: 565000,
        damage: '5d8 E & F',
        critical: 'Burn 3d8',
        range: '40 ft.',
        capacity: '100 charges',
        usage: 20,
        bulk: 'L',
        special: 'Line, unwieldy',
        category: 'Plasma',
    },
    // PROJECTILE
    {
        name: 'Semi-auto pistol, tactical',
        level: 1,
        price: 260,
        damage: '1d6 P',
        critical: '--',
        range: '30 ft.',
        capacity: '9 rounds',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Semi-auto pistol, advanced',
        level: 7,
        price: 5500,
        damage: '2d6 P',
        critical: '--',
        range: '60 ft.',
        capacity: '12 rounds',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Semi-auto pistol, elite',
        level: 10,
        price: 18200,
        damage: '3d6 P',
        critical: '--',
        range: '60 ft.',
        capacity: '12 rounds',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Semi-auto pistol, paragon',
        level: 13,
        price: 45200,
        damage: '4d6 P',
        critical: '--',
        range: '60 ft.',
        capacity: '16 rounds',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Gyrojet pistol, tactical',
        level: 15,
        price: 91500,
        damage: '3d12 B',
        critical: 'Knockdown',
        range: '80 ft.',
        capacity: '8 mini-rockets',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Gyrojet pistol, advanced',
        level: 17,
        price: 212700,
        damage: '4d12 B',
        critical: 'Knockdown',
        range: '80 ft.',
        capacity: '8 mini-rockets',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Gyrojet pistol, elite',
        level: 20,
        price: 715800,
        damage: '5d12 B',
        critical: 'Knockdown',
        range: '80 ft.',
        capacity: '8 mini-rockets',
        usage: 1,
        bulk: 'L',
        special: 'Analog',
        category: 'Projectile',
    },
]

// Table 7-4 (Condensed Longarms for layout)
export const LONGARMS_SAMPLE: EquipmentTableItem[] = [
    {
        name: 'Hunting rifle',
        level: 1,
        price: 240,
        damage: '1d8 P',
        critical: '--',
        range: '90 ft.',
        capacity: '6 rounds',
        usage: 1,
        bulk: '1',
        special: 'Analog',
        category: 'Projectile',
    },
    {
        name: 'Scattergun, utility',
        level: 1,
        price: 235,
        damage: '1d4 P',
        critical: '--',
        range: '15 ft.',
        capacity: '4 shells',
        usage: 1,
        bulk: '1',
        special: 'Analog, blast',
        category: 'Projectile',
    },
    {
        name: 'Laser rifle, azimuth',
        level: 1,
        price: 425,
        damage: '1d8 F',
        critical: 'Burn 1d6',
        range: '120 ft.',
        capacity: '20 charges',
        usage: 1,
        bulk: '1',
        special: '--',
        category: 'Laser',
    },
    {
        name: 'Laser rifle, corona',
        level: 6,
        price: 4650,
        damage: '2d6 F',
        critical: 'Burn 1d6',
        range: '120 ft.',
        capacity: '40 charges',
        usage: 1,
        bulk: '1',
        special: '--',
        category: 'Laser',
    },
    {
        name: 'Plasma rifle, red star',
        level: 6,
        price: 4600,
        damage: '1d10 E & F',
        critical: 'Burn 1d4',
        range: '40 ft.',
        capacity: '40 charges',
        usage: 4,
        bulk: '2',
        special: 'Line, unwieldy',
        category: 'Plasma',
    },
    {
        name: 'Scattergun, snub',
        level: 8,
        price: 8303,
        damage: '1d12 P',
        critical: '--',
        range: '15 ft.',
        capacity: '8 shells',
        usage: 1,
        bulk: '1',
        special: 'Analog, blast',
        category: 'Projectile',
    },
    {
        name: 'Laser rifle, aphelion',
        level: 9,
        price: 14300,
        damage: '3d6 F',
        critical: 'Burn 1d6',
        range: '120 ft.',
        capacity: '40 charges',
        usage: 1,
        bulk: '1',
        special: '--',
        category: 'Laser',
    },
    {
        name: 'Autobeam rifle, tactical',
        level: 11,
        price: 26900,
        damage: '5d4 F',
        critical: 'Burn 2d4',
        range: '60 ft.',
        capacity: '40 charges',
        usage: 4,
        bulk: '2',
        special: 'Automatic',
        category: 'Laser',
    },
    {
        name: 'Laser rifle, perihelion',
        level: 13,
        price: 53800,
        damage: '5d6 F',
        critical: 'Burn 2d6',
        range: '130 ft.',
        capacity: '100 charges',
        usage: 2,
        bulk: '1',
        special: '--',
        category: 'Laser',
    },
]

// Table 7-5 Heavy Weapons Sample
export const HEAVY_WEAPONS_SAMPLE: EquipmentTableItem[] = [
    {
        name: 'Artillery laser, azimuth',
        level: 1,
        price: 425,
        damage: '1d10 F',
        critical: 'Burn 1d6',
        range: '120 ft.',
        capacity: '20 charges',
        usage: 2,
        bulk: '3',
        special: 'Penetrating',
        category: 'Laser',
    },
    {
        name: 'Flamethrower, ifrit-class',
        level: 2,
        price: 780,
        damage: '1d6 F',
        critical: 'Burn 1d6',
        range: '15 ft.',
        capacity: '20 petrol',
        usage: 4,
        bulk: '2',
        special: 'Analog, blast, unwieldy',
        category: 'Flame',
    },
    {
        name: 'Reaction cannon, light',
        level: 1,
        price: 250,
        damage: '1d10 P',
        critical: '--',
        range: '90 ft.',
        capacity: '6 rounds',
        usage: 1,
        bulk: '3',
        special: 'Penetrating',
        category: 'Projectile',
    },
    {
        name: 'Machine gun, squad',
        level: 4,
        price: 2060,
        damage: '1d10 P',
        critical: '--',
        range: '60 ft.',
        capacity: '40 rounds',
        usage: 2,
        bulk: '2',
        special: 'Analog, automatic',
        category: 'Projectile',
    },
    {
        name: 'Shock caster, static',
        level: 6,
        price: 4620,
        damage: '1d12 E',
        critical: '--',
        range: '40 ft.',
        capacity: '40 charges',
        usage: 2,
        bulk: '2',
        special: 'Explode (10 ft.), unwieldy',
        category: 'Shock',
    },
    {
        name: 'Plasma cannon, red star',
        level: 8,
        price: 8650,
        damage: '2d10 E & F',
        critical: 'Burn 1d8',
        range: '100 ft.',
        capacity: '40 charges',
        usage: 5,
        bulk: '2',
        special: 'Explode (5 ft.), unwieldy',
        category: 'Plasma',
    },
]

// Table 7-6 Sniper Weapons
export const SNIPER_WEAPONS: EquipmentTableItem[] = [
    {
        name: 'Shirren-eye rifle, tactical',
        level: 2,
        price: 755,
        damage: '1d10 P',
        critical: '--',
        range: '70 ft.',
        capacity: '1 round',
        usage: 1,
        bulk: '1',
        special: 'Analog, sniper (250 ft.), unwieldy',
    },
    {
        name: 'Shirren-eye rifle, advanced',
        level: 8,
        price: 9350,
        damage: '2d10 P',
        critical: '--',
        range: '70 ft.',
        capacity: '4 rounds',
        usage: 1,
        bulk: '2',
        special: 'Analog, sniper (500 ft.), unwieldy',
    },
    {
        name: 'Shirren-eye rifle, elite',
        level: 13,
        price: 54000,
        damage: '4d10 P',
        critical: '--',
        range: '80 ft.',
        capacity: '6 rounds',
        usage: 1,
        bulk: '2',
        special: 'Analog, sniper (750 ft.), unwieldy',
    },
    {
        name: 'Shirren-eye rifle, paragon',
        level: 16,
        price: 147200,
        damage: '6d10 P',
        critical: '--',
        range: '80 ft.',
        capacity: '6 rounds',
        usage: 1,
        bulk: '1',
        special: 'Analog, sniper (1,000 ft.), unwieldy',
    },
]

// Table 7-7 Grenades
export const GRENADES_SAMPLE: EquipmentTableItem[] = [
    {
        name: 'Frag grenade I',
        level: 1,
        price: 35,
        range: '20 ft.',
        capacity: 'Drawn',
        bulk: 'L',
        special: 'Explode (1d6 P, 15 ft.)',
    },
    {
        name: 'Shock grenade I',
        level: 1,
        price: 130,
        range: '20 ft.',
        capacity: 'Drawn',
        bulk: 'L',
        special: 'Explode (1d8 E, 15 ft.)',
    },
    {
        name: 'Smoke grenade',
        level: 1,
        price: 40,
        range: '20 ft.',
        capacity: 'Drawn',
        bulk: 'L',
        special: 'Explode (smoke cloud 1 minute, 20 ft.)',
    },
    {
        name: 'Stickybomb grenade I',
        level: 1,
        price: 170,
        range: '20 ft.',
        capacity: 'Drawn',
        bulk: 'L',
        special: 'Explode (entangled 2d4 rounds, 10 ft.)',
    },
    {
        name: 'Flash grenade I',
        level: 2,
        price: 275,
        range: '20 ft.',
        capacity: 'Drawn',
        bulk: 'L',
        special: 'Explode (blinded 1d4 rounds, 5 ft.)',
    },
    {
        name: 'Frag grenade II',
        level: 4,
        price: 700,
        range: '20 ft.',
        capacity: 'Drawn',
        bulk: 'L',
        special: 'Explode (2d6 P, 15 ft.)',
    },
]

// Table 7-10 Solarian Weapon Crystals Sample
export const SOLARIAN_CRYSTALS_SAMPLE: EquipmentTableItem[] = [
    {
        name: 'Graviton crystal, least',
        level: 5,
        price: 2900,
        damage: '+1d3',
        critical: 'Knockdown',
        bulk: '--',
    },
    {
        name: 'Photon crystal, least',
        level: 5,
        price: 2950,
        damage: '+1d3 F',
        critical: 'Burn 1d6',
        bulk: '--',
    },
    {
        name: 'Gluon crystal, least',
        level: 6,
        price: 3900,
        damage: '+1d4',
        critical: 'Wound',
        bulk: '--',
    },
    {
        name: 'Graviton crystal, minor',
        level: 8,
        price: 9200,
        damage: '+1d6',
        critical: 'Knockdown',
        bulk: '--',
    },
    {
        name: 'Photon crystal, minor',
        level: 8,
        price: 9300,
        damage: '+1d6 F',
        critical: 'Burn 1d6',
        bulk: '--',
    },
]

export const WEAPON_DESCRIPTIONS: WeaponDescription[] = [
    {
        name: 'Cryo Weapons',
        text: 'Cryo weapons generate blasts of supercooled gas that can damage or incapacitate a target. The gas is kept within a charged cryochamber attached to the weapon. While primitive models simply sprayed these freezing chemicals like a flamethrower, modern models use a containment beam to deliver deadly frozen particles to targets at impressive ranges. Most cryo weapons automatically replenish their reservoirs of reactive chemicals by drawing and processing various gases from the atmosphere, needing only batteries to maintain their ammunition supply.',
    },
    {
        name: 'Cryopike',
        text: 'The haft of a cryopike is a long aluminum or carbon-steel shaft with an adjustable rubber grip. A cryopike emits a blast of supercooled gas from its tip that acts as a freezing blade.',
    },
    {
        name: 'Zero Cannon',
        text: "Zero cannons project a freezing line straight out from a generator, affecting any targets within the line. A pair of tanks in the cannon's heavy stock contain chemical coolants that produce a violent endothermic reaction when mixed in the insulated barrel.",
    },
    {
        name: 'Zero Pistol',
        text: 'Zero pistols have a weighted grip to balance their unusually heavy barrels. A cylindrical canister over the barrel contains and directs the coolants.',
    },
    {
        name: 'Flame Weapons',
        text: 'Flame weapons deal fire damage without using lasers or plasma. This flame damage usually comes via superheated metal coils or gas ignition, but weapon manufacturers may devise other methods as well. Flame weapons often have the ability to set targets on fire, dealing burn damage in addition to their initial fire damage when they land especially effective hits. Most flame weapons rely on a reactive blend of hydrocarbons called petrol for ammunition, rather than batteries.',
    },
    {
        name: 'Flame Doshko',
        text: 'When activated, the blade of this doshko heats up by means of internal heating coils. The doshko deals fire damage and can also cause traumatic injuries.',
    },
    {
        name: 'Laser Weapons',
        text: "Laser weapons emit highly focused beams of light that deal fire damage. These beams can pass through glass and other transparent physical barriers, dealing damage to such barriers as they pass through. Barriers of energy or magical force block lasers. Invisible creatures don't take damage from lasers, as the beams pass through them harmlessly. Fog, smoke, and other clouds provide both cover and concealment from laser attacks. Lasers can penetrate darkness, but they don't provide any illumination.",
    },
    {
        name: 'Operative Weapons',
        text: 'Operative melee weapons are basic in design, but they are capable of dealing precise damage when wielded by a trained combatant. An operative can use the trick attack class feature with a weapon with the operative special property.',
    },
    {
        name: 'Plasma Weapons',
        text: 'Superheated or electromagnetically charged gas becomes ionized plasma, which plasma weapons emit in a controlled blast. Ionized plasma deals both electricity and fire damage, tearing through organic flesh and metal alike. Plasma beams can be projected, as from a gun, or maintained in a steady beam with a powerful magnetic field, as the blade of a melee weapon.',
    },
    {
        name: 'Projectile Weapons',
        text: 'Projectile weapons fire solid rounds, such as bullets or rockets. While projectile weapons are relatively antiquated, they provide serviceable firepower at a reasonable price to many travelers and traders.',
    },
    {
        name: 'Shock Weapons',
        text: "Shock weapons emit powerful electrical blasts that can damage and potentially stun enemies. Ranged versions use a low-power laser to direct these weapons' electrical arcs. Electrical blasts can also leap to adjacent targets, making the weapons well suited for stunning groups of enemies.",
    },
    {
        name: 'Sonic Weapons',
        text: "Sonic weapons emit sonar waves at frequencies that are designed to injure or incapacitate enemies. Many of them are termed 'low-frequency devices' (LFDs) and 'high-frequency devices' (HFDs) based on the frequencies at which they operate and damage foes.",
    },
    {
        name: 'Solarian Weapon Crystals',
        text: 'Solarian weapon crystals are used by solarians to enhance their solar weapons. Complete rules for solarian weapon crystals appear in Weapon Types on page 170.',
    },
    {
        name: 'Uncategorized Weapons',
        text: 'The following weapons are not considered to be a part of any other weapon category, and they follow the normal rules for weapons unless defined otherwise in their descriptions: Battleglove, Bow, Carbonedge Shuriken, Club, Curve Blade, Devastation Blade, Doshko, Dueling Sword, Fangblade, Grindblade, Hammer, IMDS Missile Launcher, Injection Glove, Longsword, Longsword Dimensional Slice, Longsword Microserrated, Longsword Molecular Rift, Longsword Sintered, Longsword Ultrathin, Longsword Zero-Edge, Monowhip, Needler Pistol, Needler Rifle, NIL Grenade Launcher, Nyfiber Net, Pike, Spear, Staff, Starknife, Swoop Hammer, Taclash, Unarmed Strike, Ammunition, Arrows, Battery, Darts, Flare, Grenade Arrow, Mini-Rockets, Missile, Petrol Tank, Rounds, Scattergun Shells.',
    },
]
