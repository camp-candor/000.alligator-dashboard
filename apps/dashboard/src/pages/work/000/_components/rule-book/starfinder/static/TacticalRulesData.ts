export const COMBAT_ACTIONS_DATABASE = [
    {
        action: 'Attack (Melee or Ranged)',
        type: 'Standard',
        provokes: 'Ranged only',
        note: 'Standard single attack with an armed weapon or unarmed strike.',
    },
    {
        action: 'Cast a Spell',
        type: 'Standard',
        provokes: 'Yes',
        note: 'Cast a spell from your class directory (some may be longer actions).',
    },
    {
        action: 'Activate an Item',
        type: 'Standard',
        provokes: 'Usually',
        note: 'Boot up, inject, or configure technical/magical apparatus.',
    },
    {
        action: 'Combat Maneuver',
        type: 'Standard',
        provokes: 'No',
        note: 'Resolve specialized physical trick against KAC + 8.',
    },
    {
        action: 'Cover Fire',
        type: 'Standard',
        provokes: 'Yes',
        note: "Provide cover benefits (+2 AC) to an ally against a target's attacks.",
    },
    {
        action: 'Fight Defensively',
        type: 'Standard',
        provokes: 'No',
        note: 'Take -4 to attacks to gain +2 to AC for 1 round.',
    },
    {
        action: 'Misdirection',
        type: 'Standard',
        provokes: 'Yes',
        note: "Distract target; next ally's attack gets +2 vs target.",
    },
    {
        action: 'Use Special Ability',
        type: 'Standard',
        provokes: 'Varies',
        note: 'Execute class features, racial potentials, or monster traits.',
    },
    {
        action: 'Move',
        type: 'Move',
        provokes: 'Yes',
        note: 'Traverse up to your movement speed parameter.',
    },
    {
        action: 'Draw/Sheathe Weapon',
        type: 'Move',
        provokes: 'No',
        note: 'Equip or store hardware. (Free if BAB +1 and moving).',
    },
    {
        action: 'Reload',
        type: 'Move',
        provokes: 'Yes',
        note: 'Replenish ammunition or battery capacity.',
    },
    {
        action: 'Stand Up',
        type: 'Move',
        provokes: 'Yes',
        note: 'Recover from Prone status effect.',
    },
    {
        action: 'Charge',
        type: 'Full',
        provokes: 'Yes',
        note: 'Move up to double speed in straight line and attack (-2 attack, -2 AC).',
    },
    {
        action: 'Full Attack',
        type: 'Full',
        provokes: 'Ranged only',
        note: 'Make two attacks, each with a -4 penalty.',
    },
    {
        action: 'Run',
        type: 'Full',
        provokes: 'Yes',
        note: 'Move up to 4x speed in straight line, lose Dex to AC.',
    },
    {
        action: 'Delay',
        type: 'Special',
        provokes: 'No',
        note: 'Postpone your entire turn until later in the initiative queue.',
    },
    {
        action: 'Ready an Action',
        type: 'Standard',
        provokes: 'No',
        note: 'Prepare a Standard or Move action to execute when a trigger occurs.',
    },
    {
        action: 'Attack of Opportunity',
        type: 'Reaction',
        provokes: 'No',
        note: 'Free melee strike when target leaves threatened square or acts carelessly.',
    },
]

export const COMBAT_MANEUVERS = [
    {
        name: 'Bull Rush',
        effect: 'Knock target back 5 ft. (+5 ft. per 5 over KAC+8).',
    },
    {
        name: 'Dirty Trick',
        effect: 'Inflict a minor penalty (blinded, deafened, entangled) for 1 round.',
    },
    { name: 'Disarm', effect: 'Force target to drop one held apparatus.' },
    {
        name: 'Grapple',
        effect: "Pin target in place, applying 'Grappled' status.",
    },
    {
        name: 'Reposition',
        effect: 'Move target to a different valid coordinate within your reach.',
    },
    {
        name: 'Sunder',
        effect: "Damage target's equipment or weaponry directly.",
    },
    { name: 'Trip', effect: 'Knock target Prone.' },
]

export const COVER_CONCEALMENT_REGISTRY = [
    {
        type: 'Soft Cover',
        trigger: 'Creatures in line of effect',
        acBonus: '+4',
        reflexBonus: 'None',
        stealth: 'No',
    },
    {
        type: 'Partial Cover',
        trigger: 'Up to half target obscured',
        acBonus: '+2',
        reflexBonus: '+1',
        stealth: 'Yes',
    },
    {
        type: 'Normal Cover',
        trigger: 'Over half target obscured',
        acBonus: '+4',
        reflexBonus: '+2',
        stealth: 'Yes',
    },
    {
        type: 'Improved Cover',
        trigger: 'Target almost completely hidden',
        acBonus: '+8',
        reflexBonus: '+4 (+10 Stealth)',
        stealth: 'Yes',
    },
    {
        type: 'Total Cover',
        trigger: 'No line of effect exists',
        acBonus: 'N/A',
        reflexBonus: 'N/A',
        stealth: "N/A (Can't be attacked)",
    },
    {
        type: 'Concealment',
        trigger: 'Fog, dim light, foliage',
        effect: '20% miss chance on attacks against target.',
    },
    {
        type: 'Total Concealment',
        trigger: 'Complete darkness, invisibility',
        effect: '50% miss chance; must guess target square.',
    },
]

export const CONDITIONS_DICTIONARY = [
    {
        name: 'Bleeding',
        desc: 'Take indicated damage at the start of each turn. Requires DC 15 Medicine or healing to patch.',
    },
    {
        name: 'Blinded',
        desc: '-2 AC, lose Dex to AC. -4 perception/str/dex skills. Targets have Total Concealment.',
    },
    {
        name: 'Confused',
        desc: 'Roll d% to determine random behavior (babble, attack self, attack nearest).',
    },
    {
        name: 'Dying',
        desc: 'Unconscious and bleeding out. Lose Resolve Points each turn unless stabilized.',
    },
    {
        name: 'Entangled',
        desc: 'Move at half speed. -2 AC, -2 attacks, -4 Dex. Cannot run or charge.',
    },
    {
        name: 'Fatigued',
        desc: 'Cannot run or charge. -1 penalty to AC, attacks, melee damage, Str/Dex skills.',
    },
    { name: 'Flat-Footed', desc: '-2 penalty to AC. Cannot take reactions.' },
    {
        name: 'Grappled',
        desc: 'Cannot move. -2 penalty to AC, attacks, reflex saves, Dex skills. Can only use 1-handed weapons.',
    },
    { name: 'Off-Target', desc: '-2 penalty to attack rolls.' },
    {
        name: 'Prone',
        desc: '-4 melee attacks. +4 AC vs ranged, -4 AC vs melee. Must use Move action to stand up.',
    },
    {
        name: 'Staggered',
        desc: 'Can only take a single Standard OR Move action each turn.',
    },
    {
        name: 'Stunned',
        desc: 'Cannot take actions. Drop held items. -2 AC, lose Dex to AC.',
    },
]
