import React from 'react'
import {
    Sparkles,
    Activity,
    Award,
    BookOpen,
    Layers,
    HelpCircle,
    ShieldAlert,
    Skull,
    Flame,
    Zap,
    Eye,
    Brain,
    Search,
    RefreshCw,
    Compass,
    AlertOctagon,
    Wand2,
    Cpu,
    Bookmark,
} from 'lucide-react'

// Types for Spell List Data
interface SpellShort {
    name: string
    desc: string
    resolve?: boolean // Superscript R
}

// All Mystic Spells list from the images
const MYSTIC_SPELLS: Record<string, SpellShort[]> = {
    '0-LEVEL (0-LEVEL MYSTIC)': [
        { name: 'Daze', desc: 'Humanoid creature of CR 3 or lower is dazed.' },
        {
            name: 'Detect Affliction',
            desc: 'Determine whether a creature or object has been poisoned, is diseased, is cursed, or is suffering a similar affliction.',
        },
        {
            name: 'Detect Magic',
            desc: 'Detect spells and magic items within 60 feet.',
        },
        { name: 'Fatigue', desc: 'Touched creature is fatigued.' },
        { name: 'Ghost Sound', desc: 'Create minor illusory sounds.' },
        { name: 'Grave Words', desc: 'Force a corpse to babble.' },
        {
            name: 'Psychokinetic Hand',
            desc: 'Telekinetically move an object of 1 bulk or less.',
        },
        { name: 'Stabilize', desc: 'Cause a dying creature to stabilize.' },
        {
            name: 'Telekinetic Projectile',
            desc: 'Telekinetically hurl an object, dealing 1d6 damage to the target and object.',
        },
        {
            name: 'Telepathic Message',
            desc: 'Send a short telepathic message and hear simple telepathic replies.',
        },
        { name: 'Token Spell', desc: 'Perform simple magical effects.' },
    ],
    '1ST-LEVEL (1ST-LEVEL MYSTIC)': [
        {
            name: 'Charm Person',
            desc: 'Make one humanoid creature believe that it is your ally.',
        },
        {
            name: 'Command',
            desc: 'One creature obeys a select command for 1 round.',
        },
        {
            name: 'Confusion, Lesser',
            desc: 'One living creature is confused for 1 round.',
        },
        { name: 'Detect Radiation', desc: 'Detect radiation within 120 feet.' },
        { name: 'Detect Thoughts', desc: "'Listen' to surface thoughts." },
        { name: 'Disguise Self', desc: 'Change your appearance.' },
        {
            name: 'Fear',
            desc: "Frighten a single living creature that's of CR 4 or lower for 1d4 rounds.",
        },
        {
            name: 'Identify',
            desc: 'Gain a +10 bonus to identify items of a magic or technological nature.',
        },
        {
            name: 'Keen Senses',
            desc: 'Target gains low-light vision and a +2 bonus to Perception checks.',
        },
        {
            name: 'Life Bubble',
            desc: 'Encase targeted creatures with a shell of tolerable atmosphere.',
        },
        {
            name: 'Mind Link',
            desc: 'Instantly and telepathically communicate information to a creature.',
        },
        {
            name: 'Mind Thrust',
            desc: 'Mentally deal 2d10 damage to one target.',
        },
        {
            name: 'Mystic Cure',
            desc: 'Restore 1d8 + your Wisdom modifier Hit Points to a living creature.',
        },
        {
            name: 'Reflecting Armor',
            desc: 'Sheath of mystical force can reflect damage back on foe.',
        },
        {
            name: 'Remove Condition, Lesser',
            desc: 'Remove one minor harmful condition affecting a creature.',
        },
        {
            name: 'Share Language',
            desc: 'Target understands chosen languages.',
        },
        {
            name: 'Wisp Ally',
            desc: 'Create wisp of energy that shines light and distracts an enemy.',
        },
    ],
    '2ND-LEVEL (2ND-LEVEL MYSTIC)': [
        {
            name: 'Augury',
            desc: 'Learn whether an action will be good or bad.',
            resolve: true,
        },
        {
            name: 'Command Undead',
            desc: 'Undead creature obeys your commands.',
        },
        {
            name: 'Darkvision',
            desc: 'Grant ability to see 60 feet in total darkness.',
        },
        {
            name: 'Daze Monster',
            desc: 'Target living creature of CR 5 or lower is dazed.',
        },
        {
            name: 'Fear',
            desc: 'Frighten multiple creatures of CR 4 or lower for 1 minute.',
        },
        { name: 'Fog Cloud', desc: 'Create a fog that obscures vision.' },
        {
            name: 'Force Blast',
            desc: 'Cone deals 2d6 force damage and bull rushes creatures.',
        },
        { name: 'Hold Person', desc: 'Paralyze one humanoid.' },
        {
            name: 'Hurl Forcedisk',
            desc: 'Disc deals 3d6 force damage to one target then ricochets to other targets, dealing 2d6 force damage.',
        },
        {
            name: 'Inflict Pain',
            desc: 'Wracking pain imposes -2 penalty to ability checks, attack rolls, and skill checks on one target.',
        },
        {
            name: 'Mind Thrust',
            desc: 'Mentally deal 4d10 damage to one target.',
        },
        {
            name: 'Mystic Cure',
            desc: 'Restore 3d8 + your Wisdom modifier Hit Points to a living creature.',
        },
        {
            name: 'Remove Condition',
            desc: 'Remove one moderate harmful condition affecting a creature.',
        },
        {
            name: 'Restoration, Lesser',
            desc: 'Dispel magical ability penalty or cure 1d4 ability damage.',
        },
        {
            name: 'See Invisibility',
            desc: 'See invisible creatures or objects.',
        },
        {
            name: 'Shield Other',
            desc: "You take half of the target's Hit Point damage.",
            resolve: true,
        },
        {
            name: 'Spider Climb',
            desc: 'Grant ability to walk on walls and ceilings.',
        },
        { name: 'Status', desc: 'Monitor condition and position of allies.' },
        { name: 'Zone of Truth', desc: "Creatures within range can't lie." },
    ],
    '3RD-LEVEL (3RD-LEVEL MYSTIC)': [
        {
            name: 'Bestow Curse',
            desc: 'Target takes -4 penalty to attack rolls, saves, and checks or 50% chance of not acting on each of its turns.',
        },
        {
            name: 'Charm Monster',
            desc: 'Make one creature believe it is your ally or one day per level.',
        },
        {
            name: 'Clairaudience/Clairvoyance',
            desc: 'Hear or see at a distance for 1 minute per level.',
        },
        {
            name: 'Deep Slumber',
            desc: 'Put a number of creatures whose CRs total 8 or less to sleep.',
        },
        { name: 'Dispel Magic', desc: 'Cancel one magical spell or effect.' },
        {
            name: 'Fear',
            desc: 'Targets of CR 8 or lower within a cone are panicked for 1 minute.',
        },
        {
            name: 'Haste',
            desc: 'One creature per level moves and acts faster.',
        },
        {
            name: 'Hologram Memory',
            desc: "Extract a creature's memory and replay it as a hologram.",
        },
        { name: 'Irradiate', desc: 'Flood area with dangerous radiation.' },
        {
            name: 'Mind Thrust',
            desc: 'Mentally deal 7d10 damage to one target.',
        },
        {
            name: 'Mystic Cure',
            desc: 'Restore 5d8 + your Wisdom modifier Hit Points to a living creature.',
        },
        {
            name: 'Psychokinetic Strangulation',
            desc: 'Concentrate to immobilize target and deal 3d8 damage per round.',
        },
        { name: 'Ray of Exhaustion', desc: 'Ray makes target exhausted.' },
        {
            name: 'Remove Affliction',
            desc: 'Neutralize curses, diseases, infestations, poisons, and other harmful conditions affecting a creature.',
        },
        {
            name: 'Resistant Armor, Lesser',
            desc: 'Grant DR 5/- or energy resistance 5 against two energy types.',
        },
        { name: 'Slow', desc: 'One creature per level moves and acts slower.' },
        {
            name: 'Speak with Dead',
            desc: 'Corpse answers up to six questions.',
        },
        {
            name: 'Suggestion',
            desc: 'Compel a target to follow stated course of action.',
        },
        {
            name: 'Synaptic Pulse',
            desc: 'Stun all creatures within 20 feet for 1 round.',
        },
        {
            name: 'Tongues',
            desc: 'Target can speak and understand any language.',
        },
    ],
    '4TH-LEVEL (4TH-LEVEL MYSTIC)': [
        {
            name: 'Animate Dead',
            desc: 'Create controlled undead creatures out of target corpses.',
        },
        {
            name: 'Confusion',
            desc: 'Targets behave randomly for 1 round per level.',
        },
        {
            name: 'Cosmic Eddy',
            desc: 'Whirlwind deals 4d6 damage and knocks creatures prone.',
        },
        {
            name: 'Death Ward',
            desc: 'Target gains +4 bonus to saves against death spells, and is immune to negative energy and gaining negative levels.',
        },
        { name: 'Discern Lies', desc: 'Reveal deliberate falsehoods.' },
        {
            name: 'Dismissal',
            desc: 'Force a creature to return to its native plane.',
        },
        {
            name: 'Divination',
            desc: 'Gain useful advice for specific proposed actions.',
            resolve: true,
        },
        { name: 'Enervation', desc: 'Ray imposes 2 negative levels.' },
        {
            name: 'Fear',
            desc: 'All targets within a cone are panicked for 1 minute.',
        },
        { name: 'Hold Monster', desc: 'Paralyze one creature.' },
        {
            name: 'Mind Probe',
            desc: "Potentially access a target creature's memories and its knowledge.",
        },
        {
            name: 'Mind Thrust',
            desc: 'Mentally deal 10d10 damage and to fatigue a single target.',
        },
        {
            name: 'Mystic Cure',
            desc: 'Restore 12d8 + your Wisdom modifier Hit Points to a living creature or restore life to a recently slain creature.',
        },
        {
            name: 'Planar Binding',
            desc: 'Trap an extraplanar creature of CR 4 or lower until it performs a task.',
        },
        {
            name: 'Reincarnate',
            desc: 'Bring a target dead creature back to life in a random body.',
        },
        {
            name: 'Remove Radioactivity',
            desc: 'Remove ongoing radiation effects from a creature or object.',
        },
        {
            name: 'Resistant Armor',
            desc: 'Grant DR 10/- or energy resistance 10 to three energy types.',
        },
        {
            name: 'Restoration',
            desc: 'Restores ability score drain and negative levels.',
            resolve: true,
        },
        { name: 'Telepathic Bond', desc: 'Link allows allies to communicate.' },
    ],
    '5TH-LEVEL (5TH-LEVEL MYSTIC)': [
        {
            name: 'Break Enchantment',
            desc: 'Free creatures from curses, enchantments, and transmutations.',
        },
        {
            name: 'Call Cosmos',
            desc: 'Rain cosmic particles on targets, dealing 4d6 fire damage and 3d6 cold damage.',
        },
        {
            name: 'Command, Greater',
            desc: 'One creature per level obeys select command for 1 round per level.',
        },
        {
            name: 'Commune With Nature',
            desc: 'Learn about terrain for 1 mile per level.',
        },
        {
            name: 'Contact Other Plane',
            desc: 'Ask questions of extraplanar entity.',
        },
        {
            name: 'Crush Skull',
            desc: "Deal 18d8 damage to living creature's head.",
        },
        {
            name: 'Dismissal',
            desc: 'Force extraplanar creatures whose total CR is no greater than your level + 2 to return to their native planes.',
        },
        {
            name: 'Dispel Magic, Greater',
            desc: 'Cancel multiple spells or effects.',
        },
        { name: 'Dominate Person', desc: 'Control humanoid telepathically.' },
        {
            name: 'Feeblemind',
            desc: "Target's Intelligence and Charisma scores drop to 1.",
        },
        {
            name: 'Mind Thrust',
            desc: 'Mentally deal 15d10 damage to and exhaust one target.',
        },
        {
            name: 'Modify Memory',
            desc: "Change 5 minutes of target's memories.",
        },
        {
            name: 'Mystic Cure',
            desc: 'Restore 16d8 + your Wisdom modifier Hit Points to a living creature or restore life to a recently slain creature.',
        },
        {
            name: 'Mystic Cure, Mass',
            desc: 'Restore 3d8 + your Wisdom modifier Hit Points to one living creature per level.',
        },
        {
            name: 'Planar Binding',
            desc: 'Trap an extraplanar creature of CR 7 or lower until it performs a task.',
        },
    ],
    '6TH-LEVEL (6TH-LEVEL MYSTIC)': [
        { name: 'Control Gravity', desc: 'Alter gravity in an area.' },
        {
            name: 'Control Undead',
            desc: "Undead creatures follow your commands and don't attack you.",
        },
        {
            name: 'Enshrining Refuge',
            desc: "Targets can't attack or be attacked, but can exist comfortably.",
        },
        {
            name: 'Ethereal Jaunt',
            desc: 'You become ethereal for 1 round per level.',
        },
        { name: 'Flesh to Stone', desc: 'Turn a creature into a statue.' },
        {
            name: 'Gravitational Singularity',
            desc: 'Particle with infinite density pulls creatures and objects into it, dealing 12d6 damage each round to those inside.',
        },
        {
            name: 'Inflict Pain, Mass',
            desc: 'Wracking pain imposes -2 penalty to ability checks, attack rolls, and skill checks on one target per level.',
        },
        {
            name: 'Mind Thrust',
            desc: 'Mentally deal 17d10 damage to, exhaust, and stun one target.',
        },
        {
            name: 'Mystic Cure',
            desc: 'Restore 20d8 + your Wisdom modifier HP to a living creature or restore life to a recently slain creature.',
        },
        {
            name: 'Mystic Cure, Mass',
            desc: 'Restore 5d8 + your Wisdom modifier Hit Points to one living creature per level.',
        },
        {
            name: 'Planar Barrier',
            desc: 'Seal an area against all planar travel into or within it.',
        },
        {
            name: 'Planar Binding',
            desc: 'Trap an extraplanar creature of CR 10 or lower until it performs a task.',
        },
        {
            name: 'Plane Shift',
            desc: 'As many as eight creatures travel to another plane of your choice.',
        },
        {
            name: 'Psychic Surgery',
            desc: 'Cure all Intelligence, Wisdom, and Charisma damage and drain, plus remove other mental afflictions and conditions.',
        },
        {
            name: 'Regenerate',
            desc: "Grow back target's severed limbs, restore 12d8 Hit Points, and remove exhaustion and fatigue.",
        },
        {
            name: 'Resistant Armor, Greater',
            desc: 'Grant DR 15/- or energy resistance 15 against four energy types.',
        },
        {
            name: 'Shadow Walk',
            desc: 'Step into a shadowy realm to travel to a destination rapidly.',
        },
        {
            name: 'Snuff Life',
            desc: "Instantly kill or massively damage one creature per 2 caster levels, depending on targets' CRs.",
        },
        {
            name: 'Subjective Reality',
            desc: 'You convince yourself one creature or object is an illusion.',
        },
        {
            name: 'Suggestion, Mass',
            desc: 'Compel one target per level to follow stated course of action.',
        },
        {
            name: 'Telepathic Jaunt',
            desc: 'Use your telepathic bond with a creature to teleport to its location.',
        },
        {
            name: 'True Seeing',
            desc: 'Target can see things as they really are.',
        },
        {
            name: 'Vision',
            desc: 'Answer a question about a person, place, or object.',
            resolve: true,
        },
    ],
}

// All Technomancer Spells list from the images
const TECHNOMANCER_SPELLS: Record<string, SpellShort[]> = {
    '0-LEVEL (0-LEVEL TECHNOMANCER)': [
        {
            name: 'Dancing Lights',
            desc: 'Create and direct up to four lights.',
        },
        { name: 'Daze', desc: 'Humanoid creature of CR 3 or lower is dazed.' },
        {
            name: 'Detect Affliction',
            desc: 'Determine whether a creature or object has been poisoned, is diseased, is cursed, or is suffering a similar affliction.',
        },
        {
            name: 'Detect Magic',
            desc: 'Detect spells and magic items within 60 feet.',
        },
        {
            name: 'Energy Ray',
            desc: 'Ray deals 1d3 acid, cold, electricity, or fire damage.',
        },
        { name: 'Ghost Sound', desc: 'Create minor illusory sounds.' },
        {
            name: 'Mending',
            desc: 'Restore 1d4 Hit Points to an object or construct.',
        },
        {
            name: 'Psychokinetic Hand',
            desc: 'Telekinetically move an object of 1 bulk or less.',
        },
        {
            name: 'Telepathic Message',
            desc: 'Send a short telepathic message and hear simple telepathic replies.',
        },
        { name: 'Token Spell', desc: 'Perform simple magical effects.' },
        {
            name: 'Transfer Charge',
            desc: 'Move charges from one power source to another source of the same type.',
        },
    ],
    '1ST-LEVEL (1ST-LEVEL TECHNOMANCER)': [
        {
            name: 'Comprehend Languages',
            desc: 'You understand all spoken, signed, and written or tactile languages.',
        },
        { name: 'Detect Radiation', desc: 'Detect radiation within 120 feet.' },
        {
            name: 'Detect Tech',
            desc: 'Detect technological items with charges or that replenish charges within 60 feet.',
        },
        { name: 'Disguise Self', desc: 'Change your appearance.' },
        {
            name: 'Erase',
            desc: 'Remove writings of either magical or mundane nature.',
        },
        {
            name: 'Flight',
            desc: 'One creature or object per level falls slowly.',
        },
        {
            name: 'Grease',
            desc: 'Make a 10-ft. square or one object slippery.',
        },
        { name: 'Hold Portal', desc: 'Hold a door shut.' },
        {
            name: 'Holographic Image',
            desc: 'Create a silent hologram of your design.',
        },
        {
            name: 'Identify',
            desc: 'Gain a +10 bonus to identify items of a magic or technological nature.',
        },
        { name: 'Jolting Surge', desc: 'Touch deals 4d6 electricity damage.' },
        {
            name: 'Keen Senses',
            desc: 'Target gains low-light vision and a +2 bonus to Perception checks.',
        },
        {
            name: 'Life Bubble',
            desc: 'Encase targeted creatures with a shell of tolerable atmosphere.',
        },
        {
            name: 'Magic Missile',
            desc: 'Two missiles deal 1d4+1 force damage.',
        },
        {
            name: 'Overheat',
            desc: 'Deal 2d8 fire damage to creatures in cone.',
        },
        {
            name: 'Supercharge Weapon',
            desc: 'Touched weapon deals extra damage.',
        },
        {
            name: 'Unseen Servant',
            desc: 'Invisible force obeys your commands.',
        },
    ],
    '2ND-LEVEL (2ND-LEVEL TECHNOMANCER)': [
        {
            name: 'Caustic Conversion',
            desc: 'Fling magical nanites as a ranged attack that deals 4d4 acid damage to one target, plus 5 additional damage in subsequent rounds.',
        },
        {
            name: 'Command Undead',
            desc: 'Undead creature obeys your commands.',
        },
        {
            name: 'Darkvision',
            desc: 'Grant ability to see 60 feet in total darkness.',
        },
        {
            name: 'Daze Monster',
            desc: 'Target living creature of CR 5 or lower is dazed.',
        },
        { name: 'Flight', desc: 'Target moves up and down at your direction.' },
        { name: 'Fog Cloud', desc: 'Create a fog that obscures vision.' },
        {
            name: 'Holographic Image',
            desc: 'Create a hologram with some sound of your design.',
        },
        {
            name: 'Implant Data',
            desc: 'Embed one piece of data per level in a target computer or system.',
        },
        {
            name: 'Inject Nanobots',
            desc: 'Touch deals 4d8 damage to target and causes the confused condition.',
        },
        {
            name: 'Invisibility',
            desc: 'Target is invisible for 1 minute per level or until it attacks.',
        },
        { name: 'Knock', desc: 'Opens a locked or magically sealed door.' },
        {
            name: 'Logic Bomb',
            desc: 'Target computer deals 6d6 energy damage to the first creature that tries and fails to use it.',
        },
        {
            name: 'Make Whole',
            desc: 'Restore 5d6 Hit Points to an object or construct.',
        },
        {
            name: 'Microbot Assault',
            desc: 'Cloud of tiny robots harasses creatures within it.',
        },
        { name: 'Mirror Image', desc: 'Create decoy duplicates of yourself.' },
        {
            name: 'Recharge',
            desc: 'Replenish charges in a battery or item capable of holding charges.',
            resolve: true,
        },
        {
            name: 'Security Seal',
            desc: 'Magically lock a portal, a container, or a security system.',
            resolve: true,
        },
        {
            name: 'See Invisibility',
            desc: 'See invisible creatures or objects.',
        },
        {
            name: 'Spider Climb',
            desc: 'Grant ability to walk on walls and ceilings.',
        },
    ],
    '3RD-LEVEL (3RD-LEVEL TECHNOMANCER)': [
        {
            name: 'Arcane Sight',
            desc: 'Magical sources become visible to you.',
        },
        {
            name: 'Arcing Surge',
            desc: 'Deal 10d6 electricity damage in a 120-foot line.',
        },
        {
            name: 'Clairaudience/Clairvoyance',
            desc: 'Hear or see at a distance for 1 minute per level.',
        },
        {
            name: 'Discharge',
            desc: 'Disrupts or depowers one target technological item or construct.',
        },
        { name: 'Dispel Magic', desc: 'Cancel one magical spell or effect.' },
        { name: 'Displacement', desc: 'Attacks miss target 50% of the time.' },
        {
            name: 'Entropic Grasp',
            desc: 'Touch decays a construct or nonmagical manufactured item once per round per level.',
        },
        {
            name: 'Explosive Blast',
            desc: 'Deal 9d6 fire damage to creatures in a 20-foot radius.',
        },
        { name: 'Flight', desc: 'Target flies at a speed of 60 feet.' },
        {
            name: 'Handy Junkbot',
            desc: 'Create a temporary robot made of junk to perform Computers, Engineering, Piloting, and Sleight of Hand tasks.',
        },
        {
            name: 'Haste',
            desc: 'One creature per level moves and acts faster.',
        },
        {
            name: 'Healing Junkbot',
            desc: 'Robot made of junk can perform Medicine tasks and drag unconscious creature to safety.',
        },
        {
            name: 'Holographic Image',
            desc: 'Create a hologram with sound, smell, and thermal effects of your design that lasts as long as you concentrate, plus 3 additional rounds.',
        },
        {
            name: 'Instant Virus',
            desc: 'Inflict technological construct with disease.',
        },
        { name: 'Irradiate', desc: 'Flood area with dangerous radiation.' },
        {
            name: 'Nondetetection',
            desc: 'Hide target from divination and surveillance.',
            resolve: true,
        },
        {
            name: 'Probability Prediction',
            desc: 'Reroll one attack roll, save, or check.',
        },
        {
            name: 'Resistant Armor, Lesser',
            desc: 'Grant DR 5/- or energy resistance 5 against two energy types.',
        },
        { name: 'Slow', desc: 'One creature per level moves and acts slower.' },
        {
            name: 'Tongues',
            desc: 'Target can speak and understand any language.',
        },
    ],
    '4TH-LEVEL (4TH-LEVEL TECHNOMANCER)': [
        {
            name: 'Animate Dead',
            desc: 'Create controlled undead creatures out of target corpses.',
        },
        {
            name: 'Arcane Eye',
            desc: 'Invisible floating eye moves 30 feet per round and sends you visual information.',
        },
        {
            name: 'Corrosive Haze',
            desc: 'Cloud deals 4d8 acid damage per round, plus 10 additional damage.',
        },
        {
            name: 'Creation',
            desc: 'Create one object made of vegetable matter.',
        },
        {
            name: 'Destruction Protocol',
            desc: 'Turn nonhostile technological construct against your foes.',
        },
        { name: 'Dimension Door', desc: 'Teleport a short distance.' },
        {
            name: 'Dismissal',
            desc: 'Force a creature to return to its native plane.',
        },
        { name: 'Flight', desc: 'Target flies at a speed of 70 feet.' },
        {
            name: 'Holographic Image',
            desc: 'Create a hologram with sound, smell, and thermal effects that follows a script determined by you.',
        },
        {
            name: 'Invisibility, Greater',
            desc: 'Target is invisible for 1 round per level, even if it attacks.',
        },
        {
            name: 'Overload Systems',
            desc: 'Target creature has a 50% chance to lose each action.',
        },
        {
            name: 'Planar Binding',
            desc: 'Trap an extraplanar creature of CR 4 or lower until it performs a task.',
        },
        {
            name: 'Remove Radioactivity',
            desc: 'Remove ongoing radiation effects from a creature or object.',
        },
        {
            name: 'Resilient Sphere',
            desc: 'Force globe protects but traps one target.',
        },
        {
            name: 'Resistant Armor',
            desc: 'Grant DR 10/- or energy resistance 10 to three energy types.',
        },
        {
            name: 'Rewire Flesh',
            desc: 'Turn target partially into a robot, dealing 3d6 damage per round and reducing speed.',
        },
        {
            name: 'Soothing Protocol',
            desc: 'Calm a target hostile technological construct.',
        },
        {
            name: 'Wall of Fire',
            desc: 'Blazing curtain deals 2d6 fire damage out to 10 feet and 1d6 fire damage out to 20 feet; passing through the wall deals 5d6 fire damage.',
        },
    ],
    '5TH-LEVEL (5TH-LEVEL TECHNOMANCER)': [
        {
            name: 'Break Enchantment',
            desc: 'Free creatures from curses, enchantments, and transmutations.',
        },
        {
            name: 'Contact Other Plane',
            desc: 'Ask questions of an extraplanar entity, with questionable results.',
        },
        {
            name: 'Control Machines',
            desc: 'Command technological constructs within range telepathically.',
        },
        {
            name: 'Creation',
            desc: 'Create a single object made of vegetable or mineral matter.',
        },
        {
            name: 'Dismissal',
            desc: 'Force extraplanar creatures whose total CR is no greater than your level + 2 to return to their native planes.',
        },
        {
            name: 'Dispel Magic, Greater',
            desc: 'Cancel multiple magical spells or effects.',
        },
        {
            name: 'Flight',
            desc: 'You can fly at a speed of 70 feet and can hustle over long distances.',
        },
        {
            name: 'Heat Leech',
            desc: 'Deal 13d8 cold damage to creatures in a cone.',
        },
        {
            name: 'Holographic Image',
            desc: 'Create a detailed hologram that is permanent or is triggered by conditions you set.',
        },
        {
            name: 'Holographic Terrain',
            desc: 'Create a large hologram that depicts terrain and structures.',
        },
        {
            name: 'Mislead',
            desc: 'Make yourself invisible and create an illusory double of your likeness.',
        },
        { name: 'Passwall', desc: 'Create a passage through most walls.' },
        {
            name: 'Planar Binding',
            desc: 'Trap an extraplanar creature of CR 7 or lower until it performs a task.',
        },
        {
            name: 'Private Sanctum',
            desc: 'Prevent anyone from viewing or scrying an area for 24 hours.',
        },
        { name: 'Prying Eyes', desc: 'Twenty floating eyes scout for you.' },
        {
            name: 'Rapid Repair',
            desc: 'Construct or weapon regains 2d8 Hit Points per round for 1 minute.',
        },
        {
            name: 'Resistant Aegis',
            desc: 'Grant up to 10 creatures DR 5/- or energy resistance 5 to all energy types.',
        },
        {
            name: 'Synapse Overload',
            desc: 'Target takes 18d8 damage and is staggered for 1 minute.',
        },
        {
            name: 'Telekinesis',
            desc: 'Move an object, attack creatures, or hurl objects or creatures with your mind.',
        },
        { name: 'Teleport', desc: 'Instantly teleport as far as 2,000 miles.' },
        {
            name: 'Unwilling Guardian',
            desc: 'Charm a target into protecting you during combat.',
        },
        {
            name: 'Wall of Force',
            desc: 'Invisible wall is difficult to destroy.',
        },
    ],
    '6TH-LEVEL (6TH-LEVEL TECHNOMANCER)': [
        {
            name: 'Battle Junkbot',
            desc: 'Create a temporary robot from random junk, turning it into a deadly combatant.',
        },
        {
            name: 'Chain Surge',
            desc: "Deal 13d12 electricity damage to primary target and up to 10 secondary targets; one of the primary target's electrical devices stops functioning for 1 round.",
        },
        { name: 'Control Gravity', desc: 'Alter gravity in an area.' },
        {
            name: 'Control Undead',
            desc: "Undead creatures follow your commands and don't attack you.",
        },
        {
            name: 'Discharge, Greater',
            desc: 'Disrupts or depowers multiple technological items or constructs.',
        },
        {
            name: 'Disintegrate',
            desc: 'Ray reduces one creature or object to dust.',
        },
        {
            name: 'Ethereal Jaunt',
            desc: 'You become ethereal for 1 round per level.',
        },
        {
            name: 'Flight',
            desc: 'Multiple targets can fly at a speed of 60 feet.',
        },
        {
            name: 'Holographic Image',
            desc: 'Illusory double of your likeness can talk and cast spells.',
        },
        {
            name: 'Interplanetary Teleport',
            desc: 'Teleport between planets.',
            resolve: true,
        },
        {
            name: 'Invisibility, Mass',
            desc: 'Multiple targets are invisible for 1 minute per level or until one target attacks or moves away from other targets affected by spell.',
        },
        {
            name: 'Planar Barrier',
            desc: 'Seal an area against all planar travel into or within it.',
        },
        {
            name: 'Planar Binding',
            desc: 'Trap an extraplanar creature of CR 10 or lower until it performs a task.',
        },
        {
            name: 'Plane Shift',
            desc: 'As many as eight creatures travel to another plane of your choice.',
        },
        {
            name: 'Resistant Armor, Greater',
            desc: 'Grant DR 15/- or energy resistance 15 against four energy types.',
        },
        {
            name: 'Rewire Flesh, Mass',
            desc: "Deal 3d6 damage per round and reducing targets' speed during that time.",
        },
        {
            name: 'Shadow Walk',
            desc: 'Step into a shadowy realm to travel to a destination rapidly.',
        },
        {
            name: 'Shadowy Fleet',
            desc: 'Illusion of starships deals 3d6 piercing damage and 3d6 fire damage to all creatures in the affected area.',
        },
        {
            name: 'Sympathetic Vibration',
            desc: 'Deal 2d10 damage per round to freestanding structure.',
        },
        {
            name: 'Terraform',
            desc: 'Alter terrain and climate.',
            resolve: true,
        },
        {
            name: 'True Seeing',
            desc: 'Target can see things as they really are.',
        },
        { name: 'Veil', desc: 'Change appearance of a group of creatures.' },
        {
            name: 'Wall of Steel',
            desc: 'Wall has 45 Hit Points per inch of thickness and hardness 15.',
            resolve: true,
        },
    ],
}

// Featured spell detailed descriptions parsed from Image 5, 6, 7
const DETAILED_SPELLS = [
    {
        name: 'ANIMATE DEAD',
        classIcons: ['mystic', 'technomancer'],
        level: '4th',
        school: 'necromancy',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one or more corpses',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: `This spell turns corpses into undead creatures that obey your spoken commands. The undead can be made to follow you, or they can be made to remain in place and attack any creature (or a specific kind of creature) entering the area. They remain animated until they are destroyed. A destroyed undead can't be animated again.
\nYou can create one or more undead creatures with a total CR of no more than half your caster level. You can only create one type of undead with each casting of this spell. Creating undead requires special materials worth 1,000 credits x the total CR of the undead created; these materials are consumed as part of casting the spell.
\nThe undead you create remain under your control indefinitely. No matter how many times you use this spell, however, you can control only a number of undead whose total CR is no greater than your caster level. If you exceed this number, all the newly created creatures fall under your control and any excess undead from previous castings become uncontrolled. You choose which creatures are released. Once released, such undead have no particular feelings of loyalty to you, and in time they may grow in power beyond the undead you can create.
\nThe corpses you use must be as intact as the typical undead of the type you choose to create. For example, a skeleton can be created only from a mostly intact corpse (that has bones) or skeleton. A zombie can be created only from a creature with a physical anatomy.`,
    },
    {
        name: 'ARCANE EYE',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'divination (scrying)',
        castingTime: '10 minutes',
        range: 'planetary',
        effect: 'magical sensor',
        duration: '1 minute/level (D)',
        save: 'none; Spell Resistance: no',
        text: `You create an invisible magical sensor that sends you visual information. The sensor appears at any point within line of sight, but it can then travel beyond your line of sight without hindrance.
An arcane eye travels at 30 feet per round (300 feet per minute) if viewing an area ahead as a humanoid would (primarily looking at the floor) or 10 feet per round (100 feet per minute) if examining the ceiling and walls as well as the floor ahead. The arcane eye sees exactly as you would see if you were there.
\nThe arcane eye can travel in any direction as long as the spell lasts. Solid barriers block its passage, but it can pass through a hole or space as small as 1 inch in diameter. The arcane eye can't enter another plane of existence, even through Drift travel or a magical gate or similar magical portal.
\nYou must concentrate to use an arcane eye. If you do not concentrate, the sensor is inert until you concentrate again.`,
    },
    {
        name: 'ARCANE SIGHT',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'personal',
        duration: '1 minute/level (D)',
        save: 'none; Spell Resistance: no',
        text: `This spell allows you to see magic sources within 120 feet of you. The effect is similar to that of a detect magic spell, but arcane sight does not require concentration and discerns information more quickly.
\nYou know the location and caster level of all magic sources within your sight. If the magic sources are in line of sight, you can attempt a DC 28 Mysticism check (one check per source) to determine the school of magic involved in each source.
\nIf you concentrate on a specific creature within 120 feet of you as a standard action, you can determine whether it has any spellcasting or spell-like abilities and the caster level of the most powerful spell or spell-like ability the creature currently has available for use.
\nAs with detect magic, you can use this spell to identify the properties of magic items, but not of artifacts.`,
    },
    {
        name: 'ARCING SURGE',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'evocation (electricity)',
        castingTime: '1 standard action',
        range: '120 ft.',
        area: 'line-shaped burst',
        duration: 'instantaneous',
        save: 'Reflex half; Spell Resistance: yes',
        text: `You cause an electrical device in your possession to surge in power and unleash a line of electricity from the massive oversurge. This deals 10d6 electricity damage to all creatures and objects in the area.`,
    },
    {
        name: 'AUGURY',
        classIcons: ['mystic'],
        level: '2nd',
        school: 'divination',
        castingTime: '1 minute',
        range: 'personal',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: `Casting augury can tell you whether a particular action will bring good or bad results for you in the immediate future. Casting this spell takes intense personal focus and requires you to spend 1 Resolve Point.
\nThe chance for successfully receiving a meaningful reply is 75%; this roll is made secretly by the GM. A question may be so straightforward that a successful result is automatic, or it may be so vague as to have no chance of success. If the augury succeeds, you get one of four results:
\n* Weal (if the action will probably bring good results).
\n* Woe (for bad results).
\n* Weal and woe (for both).
\n* Nothing (for actions that have neither especially good nor especially bad results).
\nIf the augury isn't successful, you get the "nothing" result. A spellcaster who gets the "nothing" result has no way to tell whether it was the consequence of a failed or successful augury.
\nThe augury can see only about 30 minutes into the future, so anything that might happen beyond that time frame does not affect the result. Thus, the result might not take into account the long-term consequences of a contemplated action. Multiple castings of augury by the same creature about the same topic use the same die result as the first casting.`,
    },
    {
        name: 'BATTLE JUNKBOT',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'transmutation',
        castingTime: '1 round',
        range: 'touch',
        targets: 'at least 1 bulk of inert electronic equipment; see text',
        duration: '1 round/level',
        save: 'none; Spell Resistance: no',
        text: `You turn a pile of technological junk into a vicious robot that can hunt down and attack your enemies.
\nYou must target inert, nonworking electronic equipment of at least 1 bulk. Valid targets include a large broken computer system, nonworking or unconnected computer or robot parts, a destroyed robot or another such trashed mechanical system, or any related electronic components or combination of the above as long as the junk is found in a large enough quantity. Creating a battle junkbot also requires one ultra-capacity battery. Casting this spell drains all of the battery's charges.
\nWhile casting this spell, you use your magic and technological know-how to rearrange the junked parts and infuse them with aggression and martial skills. A battle junkbot is Small, its KAC and EAC are each equal to 15 + your technomancer level, it has hardness 15, and it has a number of Hit Points equal to half of your own (but no Stamina Points). It uses your saving throw bonuses when it is the target of spells and other targeted effects. It has a land speed of 30 feet and a fly speed of 15 feet with average maneuverability. For purposes of spells and effects that target the junkbot, it is treated as a construct with the magical and technological subtypes.
\nThe battle junkbot has four hands. It is treated as if it had the Deadly Aim and Improved Combat Maneuver (Bull Rush, Grapple, Trip) feats. It has an attack bonus equal to 6 + your technomancer level; in one hand it wields a special buzzblade dagger that deals 6d8+6 damage instead of its normal damage, and a second hand carries a special light laser pistol that deals 6d6 damage instead of its normal damage. Damage from the junkbot's special weapons counts as magic for the purpose of overcoming damage reduction.
\nYou can give new basic commands to your battle junkbot telepathically on your turn as a move action, and the junkbot can take actions as if it were a normal creature. You are aware when the robot has made an attack or combat maneuver and whether or not it was successful, as well as when the battle junkbot has been attacked, has taken damage, or is destroyed, but you can perceive nothing else through this basic telepathic link.
\nWhen the battle junkbot is destroyed or this spell ends, the electronic equipment you used to create the junkbot falls apart into refuse, its circuitry fried beyond anything recognizable. You cannot use this refuse as a target to create another junkbot.`,
    },
    {
        name: 'BESTOW CURSE',
        classIcons: ['mystic'],
        level: '3rd',
        school: 'necromancy (curse)',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one creature',
        duration: 'permanent',
        save: 'Will negates; Spell Resistance: yes',
        text: `You place a terrible curse on the target, stealing either its overall competency or its ability to think and act on its feet. Choose one of the following:
\n* The target takes a -4 penalty to ability checks, attack rolls, saving throws, and skill checks.
\n* Each turn, the target has a 50% chance to act normally; otherwise, it takes no action.
\nYou can also invent your own curse, but it should be no more powerful than those described above. The curse bestowed by this spell cannot be dispelled, but it can be removed with a break enchantment, miracle, remove affliction, or wish spell.
\nCasting this spell doesn't provoke attacks of opportunity. Bestow curse counters remove affliction.`,
    },
    {
        name: 'BREAK ENCHANTMENT',
        classIcons: ['mystic', 'technomancer'],
        level: '5th',
        school: 'abjuration',
        castingTime: '1 minute',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets:
            'up to one creature per level, no two of which can be more than 30 ft. apart',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: `This spell frees victims from curses, enchantments, and transmutations. Break enchantment can reverse even an instantaneous effect. For each such effect, you attempt a caster level check (1d20 + your caster level, maximum +15) against a DC equal to 11 + the caster level of the effect. Success means that the creature is free of the spell, curse, or effect. For a cursed magic item, the DC of the caster level check is equal to the DC of the curse.
\nIf the spell is one that can't be dispelled by dispel magic, break enchantment works only if that spell is 5th level or lower. If the effect comes from a permanent magic item, break enchantment doesn't remove the curse from the item but it does free the victim from the item's effects.`,
    },
    {
        name: 'CALL COSMOS',
        classIcons: ['mystic'],
        level: '5th',
        school: 'evocation',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        area: 'cylinder (20-ft. radius, 40 ft. high)',
        duration: '1 round/level (D)',
        save: 'none; Spell Resistance: yes',
        text: `You evoke a vertical column of dangerous material from across the universe that rains down upon creatures in the area. This matter is made up of bits of burning stars and chunks of frozen comets, and it deals 4d6 fire damage and 3d6 cold damage to every creature in the area. This damage occurs only once, when the spell is cast. For the spell's remaining duration, the fallen starstuff makes the entire area difficult terrain, and thick, swirling cosmic of particulate space matter magically block vision. This obscures all sight beyond 5 feet, including darkvision and sense through, but doesn't prevent blindsense. A creature within 5 feet of its attacker has concealment (attacks have a 20% miss chance). Creatures farther away have total concealment (50% miss chance, and the attacker can't use sight to locate the target). Additionally, the swirling cosmic particles are distracting to spellcasters in the area, who have a 20% chance of losing any spell they attempt to cast in the area. At the end of the duration, the starstuff disappears, leaving no aftereffects (other than the damage dealt).`,
    },
    {
        name: 'CAUSTIC CONVERSION',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'evocation (acid)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one creature or object',
        duration: '1 round + 1 round/3 levels',
        save: 'none; Spell Resistance: yes',
        text: `You fling magical nanites that convert water vapor around your target into deadly acid. Make a ranged attack roll against your target's EAC. If you hit, the target takes 4d4 acid damage and it takes 5 additional acid damage at the end of its turn each round for the spell's duration.`,
    },
    {
        name: 'CHAIN SURGE',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'evocation (electricity)',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        targets:
            'one primary target and up to 10 secondary targets, no two of which can be more than 30 ft. from the primary target',
        duration: 'instantaneous',
        save: 'Reflex half, see text; Spell Resistance: yes',
        text: `Choose a primary target as well as up to 10 secondary targets within 30 feet of the primary target. The primary target must be carrying or wielding some kind of equipment that uses electricity. This spell causes the primary target's electrical equipment to surge with deadly electricity, which arcs out to strike the secondary targets, dealing 13d12 electricity damage to all targets chosen.
\nIf the primary target fails its Reflex save, the spell also shorts out one of that target's electrical items (your choice) for 1 round, meaning the primary target can't use it for that period. If the primary target negates the effect entirely (such as with evasion), the secondary targets also suffer no effects.`,
    },
    {
        name: 'CHARM MONSTER',
        classIcons: ['mystic'],
        level: '3rd',
        school: 'enchantment (charm, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: '1 day/level',
        save: 'Will negates; Spell Resistance: yes',
        text: `This spell functions like charm person, except the effect is not restricted by creature type.`,
    },
    {
        name: 'CHARM PERSON',
        classIcons: ['mystic'],
        level: '1st',
        school: 'enchantment (charm, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one humanoid creature',
        duration: '1 hour/level',
        save: 'Will negates; Spell Resistance: yes',
        text: `This charm makes a humanoid creature regard you as its trusted friend and ally (treat the target's attitude as friendly). If the creature is currently being threatened or attacked by you or your allies, however, it receives a +5 bonus to its saving throw.
\nThe spell does not enable you to control the charmed creature as if it were an automaton. It is unlikely to attempt to harm you, but it is also unlikely to attack any of its true friends or allies. You can try to give the target suggestions, but you must succeed at an opposed Charisma check to convince it to do anything it wouldn't ordinarily do (retries of this check are not allowed). An affected creature never obeys suicidal or obviously harmful suggestions. Any act by you or your apparent allies that threatens the charmed creature breaks the spell. You must speak the creature's language to communicate your suggestions, or else be good at pantomiming.`,
    },
    {
        name: 'CLAIRAUDIENCE/CLAIRVOYANCE',
        classIcons: ['mystic', 'technomancer'],
        level: '3rd',
        school: 'divination (scrying)',
        castingTime: '10 minutes',
        range: 'long (400 ft. + 40 ft./level)',
        effect: 'magical sensor',
        duration: '1 minute/level (D)',
        save: 'none; Spell Resistance: no',
        text: `You create an invisible magical sensor at a specific location that enables you to hear or see (your choice) almost as if you were there. You don't need line of sight or line of effect to create this sensor in a specific spot within range, but the locale must be either a place that's familiar to you or an obvious location, such as inside a cave whose entrance you can see.`,
    },
    {
        name: 'COMMAND',
        classIcons: ['mystic'],
        level: '1st',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: '1 round',
        save: 'Will negates; Spell Resistance: yes',
        text: `You give the subject a single, simple command, which it obeys to the best of its ability on its next turn.
* Approach: On its turn, the subject moves toward you by the most direct route, taking the double move action.
* Drop: The subject drops whatever it is holding on its turn and is considered flat-footed until its next turn.
* Fall: The subject drops prone on its turn.
* Flee: The subject flees from you on its turn at its fastest possible rate.
* Halt: The subject stands in place and takes no actions for 1 round.`,
    },
    {
        name: 'CONFUSION',
        classIcons: ['mystic'],
        level: '4th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'all creatures in a 15-ft. radius burst',
        duration: '1 round/level',
        save: 'Will negates; Spell Resistance: yes',
        text: `This spell causes the targets to become confused, making them unable to determine what they should do. On their turns, roll 1d100 to determine their actions:
01-25: Act normally.
26-50: Do nothing but babble incoherently.
51-75: Deal 1d8 + Strength modifier damage to self with item in hand (or unarmed strike).
76-100: Attack the nearest creature.`,
    },
    {
        name: 'COSMIC EDDY',
        classIcons: ['mystic'],
        level: '4th',
        school: 'evocation (force)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        area: 'cylinder (15-ft. radius, 30 ft. high)',
        duration: '1 round/level (D)',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: `You create a localized vortex of crushing force and pressure. When the spell is cast, creatures in the area must succeed at a Fortitude save or take 4d6 bludgeoning damage and are knocked prone. A successful save reduces damage by half and prevents being knocked prone. Any creature that starts its turn in the eddy takes 2d6 bludgeoning damage (no save) and has its speed reduced by half for that round.`,
    },
    {
        name: 'DEATH WARD',
        classIcons: ['mystic'],
        level: '4th',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'living creature touched',
        duration: '1 minute/level',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: `The subject gains a +4 morale bonus on saving throws against death spells and death effects. The subject is immune to energy drain and any negative energy effects. The spell does not prevent physical damage, but it protects the soul matrix from destruction vectors.`,
    },
    {
        name: 'DIMENSION DOOR',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'conjuration (teleportation)',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        targets: 'you and touched objects or other willing creatures',
        duration: 'instantaneous',
        save: 'none or Will negates; Spell Resistance: no or yes',
        text: `You instantly transfer yourself from your current location to any other spot within range. You always arrive at exactly the spot desired. You can bring along up to 500 lbs of gear, plus one willing Medium or smaller creature per 3 caster levels.`,
    },
    {
        name: 'DISCHARGE',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one technological object or construct',
        duration: 'instantaneous or 1 round/level; see text',
        save: 'Fortitude negates; Spell Resistance: yes',
        text: `You disrupt the charge flow of a technological item or construct. A targeted battery or item loses all of its charges (Fortitude negates). If cast on a construct, the construct is staggered for 1 round per caster level on a failed save.`,
    },
    {
        name: 'DISINTEGRATE',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        effect: 'ray',
        duration: 'instantaneous',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: `A thin green ray springs from your pointing finger. You must succeed at a ranged touch attack against the target's EAC. If the ray hits, the target takes 14d20 damage. Any creature reduced to 0 Hit Points by this spell is entirely disintegrated, leaving behind only a trace of fine dust.`,
    },
    {
        name: 'DISPEL MAGIC',
        classIcons: ['mystic', 'technomancer'],
        level: '3rd',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one spellcaster, creature, or object',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: `You can use dispel magic to end an ongoing spell or spell-like effect. To succeed, you must attempt a caster level check (1d20 + your caster level) against a DC of 11 + the target spell's caster level.`,
    },
    {
        name: 'EXPLOSIVE BLAST',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'evocation (fire)',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        area: '20-ft.-radius spread',
        duration: 'instantaneous',
        save: 'Reflex half; Spell Resistance: yes',
        text: `An explosive blast of fire detones with a low roar, dealing 9d6 fire damage to all creatures and objects in the area. The blast does not exert significant physical pressure.`,
    },
    {
        name: 'FLIGHT',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one creature',
        duration: '1 minute/level',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: `The subject can fly at a speed of 60 feet with average maneuverability. It gains a +3 bonus to Acrobatics checks made to fly.`,
    },
    {
        name: 'HASTE',
        classIcons: ['mystic', 'technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets:
            'one creature/level, no two of which can be more than 30 ft. apart',
        duration: '1 round/level',
        save: 'Fortitude negates (harmless); Spell Resistance: yes (harmless)',
        text: `The subjects move and act with extraordinary speed, gaining a +1 bonus to attack rolls, AC, and Reflex saves. All of their speeds increase by 30 feet (to a maximum of double their normal speed).`,
    },
    {
        name: 'HOLD PERSON',
        classIcons: ['mystic'],
        level: '2nd',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one Medium or smaller humanoid creature',
        duration: '1 round/level (D)',
        save: 'Will negates; Spell Resistance: yes',
        text: `The target humanoid is paralyzed and frozen in place. It cannot move or act but can breathe and attempt a new Will save each round at the end of its turn to end the effect.`,
    },
    {
        name: 'INVISIBILITY',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'illusion (glamer)',
        castingTime: '1 standard action',
        range: 'personal or touch',
        targets: 'you or one creature touched',
        duration: '1 minute/level (D)',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: `The target creature becomes completely invisible. It is impossible to detect with normal sight. The spell ends if the subject makes any attack or casts any hostile spell.`,
    },
    {
        name: 'MAGIC MISSILE',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'evocation (force)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one or more creatures',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: yes',
        text: `You unleash two missiles of magical force from your fingertips. Each missile deals 1d4+1 force damage. The missiles strike unerringly, even if the target has cover or concealment.`,
    },
    {
        name: 'MIND THRUST',
        classIcons: ['mystic'],
        level: '1st',
        school: 'divination (mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: 'instantaneous',
        save: 'Will half; Spell Resistance: yes',
        text: `You deliver a massive psychic jolt to the target's mind, dealing 2d10 damage. A successful Will save reduces this damage by half. This has no effect on constructs or mindless targets.`,
    },
    {
        name: 'MYSTIC CURE',
        classIcons: ['mystic'],
        level: '1st',
        school: 'conjuration (healing)',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one living creature',
        duration: 'instantaneous',
        save: 'Will half (harmless); Spell Resistance: yes (harmless)',
        text: `With a touch, you channel positive energy to heal 1d8 + your Wisdom modifier Hit Points. At higher spell slot levels, this restores significantly more HP and can even revive the recently deceased.`,
    },
    {
        name: 'RECHARGE',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'transmutation',
        castingTime: '1 round',
        range: 'touch',
        targets: 'one battery or item with charges',
        duration: 'instantaneous',
        save: 'Fortitude negates (harmless); Spell Resistance: yes (harmless)',
        text: `You replenish charges in a single battery or technological device, restoring up to 1d10 + your caster level charges (up to the item's maximum capacity).`,
    },
    {
        name: 'SLOW',
        classIcons: ['mystic', 'technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets:
            'one creature/level, no two of which can be more than 30 ft. apart',
        duration: '1 round/level',
        save: 'Will negates; Spell Resistance: yes',
        text: `The affected creatures move and act at a slowed pace, taking a -1 penalty to attack rolls, AC, and Reflex saves. Slowed creatures can take only a single standard action or move action each round.`,
    },
    {
        name: 'SUGGESTION',
        classIcons: ['mystic'],
        level: '3rd',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: '1 hour/level',
        save: 'Will negates; Spell Resistance: yes',
        text: `You suggest a course of activity (limited to a sentence or two) to a target who must understand your language. The suggestion must be phrased to sound reasonable; obviously harmful or suicidal suggestions fail immediately.`,
    },
    {
        name: 'SUPERCHARGE WEAPON',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one weapon',
        duration: '1 round',
        save: 'Will negates (harmless, object); Spell Resistance: yes (harmless, object)',
        text: `You charge a weapon with explosive magical power. The next time the weapon hits a target within 1 round, it deals an additional 4d6 damage of the weapon's damage type.`,
    },
]

export default function MagicAndSpellsCompendium() {
    return (
        <div
            className="border-4 border-double border-purple-950 p-4 sm:p-6 bg-[#FCFBF9] shadow-[4px_4px_0px_rgba(147,51,234,1)] flex flex-col gap-6 text-neutral-900 mt-6"
            id="magic-and-spells-compendium-container">
            {/* ================= CHAPTER HEADER MARKER (MIMICKING IMAGE 2/10) ================= */}
            <div className="border-b-4 border-purple-900 pb-4 flex justify-between items-start font-sans">
                <div className="flex flex-col gap-1">
                    <span className="text-purple-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        RULES ENGINE REGISTER // CHAPTER X: THE SOUL'S TOLERANCE
                        & WEAVING
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-purple-950">
                        METAPHYSICAL ARCHITECTURE & ANCESTRAL FORMULAS
                    </h3>
                </div>
                <div className="bg-purple-50 border-4 border-purple-800 h-12 w-12 flex items-center justify-center shrink-0 font-mono text-xl font-black text-purple-900 shadow-sm">
                    10
                </div>
            </div>

            {/* CORE INTRO QUOTE */}
            <p className="font-serif italic text-xs md:text-sm text-neutral-850 bg-[#faf5ff] border-l-4 border-purple-600 p-4 leading-relaxed mt-[-4px]">
                Although cold technology and ancestral magic are inextricably
                entwined in this scorched world, magic nonetheless works
                according to specific rules forged in the soul's tolerance
                rather than machinery. This chapter lays out the violent process
                of casting a spell by opening channels to the Chorus, details
                how to counter and combine magical effects across bloodlines,
                describes how special abilities endure Chorus Strain, defines
                each mechanical element listed in Mythokahn's spell
                descriptions, and includes those sacred spell descriptions.
            </p>

            {/* ================= SECTION 1: CASTING SPELLS & METAPHYSICAL RULES ================= */}
            <div className="border-2 border-purple-950/20 bg-white p-5 rounded-xs shadow-xs flex flex-col gap-4">
                <h4 className="font-sans font-black text-sm text-purple-950 uppercase tracking-wider border-b border-purple-900/30 pb-2 flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-purple-700" /> SEC. 1: THE
                    CORE LAWS OF WEAVING & SOUL STRUCTURE
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-serif">
                    {/* CASTING METRIC */}
                    <div className="text-xs leading-relaxed flex flex-col gap-2">
                        <span className="font-sans font-black text-[10px] uppercase text-purple-900 tracking-wider flex items-center gap-1 border-b border-purple-10s pb-1">
                            <Activity className="w-3.5 h-3.5" /> WEAVING &
                            CHORUS SELECTION
                        </span>
                        <p>
                            <strong>Harnessing Energies:</strong> When a
                            character casts a spell, she opens a channel to her
                            Chorus and harnesses latent ancestral energies. A
                            cast spell always has{' '}
                            <strong>obvious visual or auditory effects</strong>
                            --glowing Heirloom tattoos or echoed voices; it is{' '}
                            <em>not</em> possible to clandestinely cast a spell
                            in standard operations.
                        </p>
                        <p>
                            <strong>Choosing a Spell:</strong> The first step is
                            to select a spell known from your ancestral list.
                            Casting counts against your{' '}
                            <strong>daily spell slot limits</strong> of that
                            level. You can choose to cast a spell using a
                            higher-level slot to deepen the echo if you are
                            capable of it.
                        </p>
                    </div>

                    {/* LEVEL PROTOCOLS */}
                    <div className="text-xs leading-relaxed flex flex-col gap-2">
                        <span className="font-sans font-black text-[10px] uppercase text-purple-900 tracking-wider flex items-center gap-1 border-b border-purple-10s pb-1">
                            <Layers className="w-3.5 h-3.5" /> SPELL, CASTER, &
                            SLOT RATINGS
                        </span>
                        <p>
                            <strong>Spell Level:</strong> Expresses a spell's
                            relative power rank (from 0 to 6), corresponding to
                            the iron key strength of the ancestral door. It is
                            static unless it is a variable-level spell.
                        </p>
                        <p>
                            <strong>Caster Level (CL):</strong> Represents your
                            spiritual aptitude and soul resilience. It equals
                            your levels in the spellcasting class. Caster level
                            governs spell values such as range, targets,
                            duration, and ballistic damage.
                        </p>
                        <p>
                            <strong>Variable-Level Spells:</strong> These spells
                            (such as <em>mystic cure</em>) have different
                            scaling effects depending on the level of the spell
                            slot used to attune them. If you select it again at
                            a higher level, you immediately replace the
                            lower-level version with a deeper ancestral echo.
                        </p>
                    </div>

                    {/* CHECKS & HARSH CONDITIONS */}
                    <div className="text-xs leading-relaxed flex flex-col gap-2">
                        <span className="font-sans font-black text-[10px] uppercase text-purple-900 tracking-wider flex items-center gap-1 border-b border-purple-10s pb-1">
                            <ShieldAlert className="w-3.5 h-3.5" /> HOLDING THE
                            GHOST'S GAZE & ATTACKS OF OPPORTUNITY
                        </span>
                        <p>
                            <strong>Concentration Demands:</strong> You must
                            focus fully to hold the ghost's gaze. Opening the
                            spiritual conduit lowers physical defenses and{' '}
                            <strong>provokes attacks of opportunity</strong>{' '}
                            from threatening enemies. Taking damage during a
                            casting forces a <strong>spell failure</strong>{' '}
                            unless you succeed at a special concentration check.
                        </p>
                        <p>
                            <strong>Harsh Environments:</strong> Attempting
                            spells inside severe weather (scorching winds, toxic
                            storms) or vehicle drift shaking triggers
                            concentration failure. In extremely violent
                            conditions like earthquakes or hurricanes,
                            concentration is{' '}
                            <strong>entirely impossible</strong>.
                        </p>
                    </div>
                </div>

                {/* BRINGING BACK THE DEAD BOX */}
                <div className="bg-red-50/45 border border-red-900/30 p-4 rounded-xs mt-2">
                    <h5 className="font-sans font-black text-xs text-red-950 uppercase tracking-widest flex items-center gap-1.5 border-b border-red-900/20 pb-1.5 mb-2">
                        <Skull className="w-4 h-4 text-red-700" /> RESURRECTION
                        PHYSICS & REVIVIFICATION LIMITS (PAGE 332)
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-serif text-[11.5px] leading-relaxed text-neutral-800">
                        <div className="flex flex-col gap-2">
                            <p>
                                <strong>
                                    Negative Levels & Constitution Drain:
                                </strong>{' '}
                                Any creature pulled back from the Dream-Tide by{' '}
                                <em>raise dead</em> usually gains{' '}
                                <strong>2 permanent negative levels</strong> due
                                to soul abrasion. If the character was 1st or
                                2nd level (or CR 2 or less for monsters) at the
                                time of death, their permanent{' '}
                                <strong>
                                    Constitution score is reduced by 2
                                </strong>{' '}
                                instead of gaining negative levels.
                            </p>
                            <p>
                                <strong>Preventing Revivification:</strong>{' '}
                                Enemies can take tactical measures to prevent
                                resurrection, such as capturing the deceased's
                                soul, disintegrating the physical anatomy, or
                                applying unlife preservation runes.
                            </p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p>
                                <strong>
                                    Revivification Against One's Will:
                                </strong>{' '}
                                A soul{' '}
                                <strong>
                                    cannot be returned to life if it does not
                                    wish to be
                                </strong>
                                . The soul automatically knows the alignment,
                                patron deity, and intentions of the character
                                attempting the revivification, which can serve
                                as a refusal threshold.
                            </p>
                            <p>
                                <strong>Time Boundaries:</strong> Standard{' '}
                                <em>raise dead</em> procedures are strictly
                                bounded; the target must have been dead for no
                                more than{' '}
                                <strong>1 day per caster level</strong> before
                                the soul dissolves into the vast Dream-Tide
                                beyond physical coordinates.
                            </p>
                        </div>
                    </div>
                </div>

                {/* STACKING & SPECIAL ABILITIES CODES */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-serif text-xs mt-2 pt-2 border-t border-purple-900/10">
                    <div className="flex flex-col gap-2.5">
                        <span className="font-sans font-black text-[10px] uppercase text-purple-900 tracking-wider flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" /> COMBINING MAGIC
                            EFFECTS
                        </span>
                        <p className="leading-relaxed">
                            <strong>Non-Stacking Bounds:</strong> Magical
                            effects providing duplicate bonuses or penalties to
                            the same attributes (such as attack rolls, damage
                            rolls, or saves) <strong>do not stack</strong>. Only
                            the highest value governs the soul.
                            <br />
                            <strong>Exception:</strong> Direct spell damage from
                            multiple distinct sources is always fully{' '}
                            <strong>cumulative</strong>.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2.5">
                        <span className="font-sans font-black text-[10px] uppercase text-purple-900 tracking-wider flex items-center gap-1.5">
                            <RefreshCw className="w-3.5 h-3.5" /> DURATION &
                            LEVEL STRENGTHS
                        </span>
                        <p className="leading-relaxed">
                            <strong>Different Strengths:</strong> If identical
                            mental effects or ancestral echoes are placed, only
                            the strongest governs the target's coordinates.
                            <br />
                            <strong>Multiple Mental Controls:</strong>{' '}
                            Conflicting domination requests from separate
                            casters force{' '}
                            <strong>opposed Charisma checks</strong> to
                            determine which controller's voice is obeyed.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2.5">
                        <span className="font-sans font-black text-[10px] uppercase text-purple-900 tracking-wider flex items-center gap-1.5">
                            <HelpCircle className="w-3.5 h-3.5" /> COUNTERING,
                            NEGATING & SP. ABILITIES
                        </span>
                        <p className="leading-relaxed">
                            <strong>Countering Spells:</strong> Specific spell
                            matrices negate one another immediately in a battle
                            of Choruses (e.g. casting <em>slow</em> directly at
                            a target affected by <em>haste</em>).
                            <br />
                            <strong>Special Abilities:</strong> Non-spell
                            ancestral structures are grouped as{' '}
                            <strong>Spell-Like (Sp)</strong>,{' '}
                            <strong>Supernatural (Su)</strong>, or{' '}
                            <strong>Extraordinary (Ex)</strong> abilities.
                        </p>
                    </div>
                </div>
            </div>

            {/* ================= SECTION 2: SPELL TEMPLATE & SCHOOLS (MIMICKING IMAGES 12, 13) ================= */}
            <div className="border-2 border-purple-950/20 bg-white p-5 rounded-xs shadow-xs flex flex-col gap-4">
                <h4 className="font-sans font-black text-sm text-purple-950 uppercase tracking-wider border-b border-purple-900/30 pb-2 flex items-center gap-2">
                    <Bookmark className="w-5 h-5 text-purple-700" /> SEC. 2:
                    SCHOOLS OF MAGIC & THE SPELL DESCRIPTION FORMAT
                </h4>

                {/* EIGHT SCHOOLS OF MAGIC */}
                <div>
                    <span className="font-sans font-black text-[9px] uppercase text-purple-955 tracking-wider block mb-1.5">
                        THE EIGHT GRAND SCHOOLS & ANOMALIES (PAGE 333 - 334)
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-serif leading-relaxed">
                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                ABJURATION:
                            </strong>
                            Protective spells. Abjurations create barriers,
                            banish extraplanar entities, and absorb hostile
                            energy grids. Pressuring physical barriers triggers
                            resistance.
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                CONJURATION:
                            </strong>
                            Spells that bring creatures, objects, or material
                            energy forms into being, or transport them
                            coordinates. Conjured items must arrive on solid
                            supporting surfaces.
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                DIVINATION:
                            </strong>
                            Enables learning long-forgotten secrets, scanning
                            coordinates, detecting invisible targets, and
                            prophesying futures. Attempts to peer through the
                            Gap always fail.
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                ENCHANTMENT:
                            </strong>
                            Affects bio-neural minds, manipulating or
                            controlling action behaviors. All enchantments are
                            mind-affecting. Subdivided into charms and
                            compulsions.
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                EVOCATION:
                            </strong>
                            Manipulates raw energy vectors or taps unseen power
                            grids to materialize massive bursts of damage (fire,
                            cold, electricity, acid, or force missiles).
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                ILLUSION:
                            </strong>
                            Deceives coordinates of sensory systems. Combines
                            visual, auditory, smelling, and thermal stimuli
                            mimicking real targets.
                            <br />
                            <strong>Disbelieving:</strong> Requires move actions
                            to study.
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                NECROMANCY:
                            </strong>
                            Spells manipulating power thresholds of death,
                            unlife, and biological life force. Necromancy is the
                            governing school for animating undead soldiers or
                            siphoning soul matrices.
                        </div>

                        <div className="p-3 bg-purple-50/10 border border-purple-950/10 rounded-sm">
                            <strong className="font-sans text-[10px] uppercase text-purple-900 font-bold block mb-0.5">
                                TRANSMUTATION:
                            </strong>
                            Alters physical shapes, structural properties, or
                            materials of targets (e.g. converting solid organic
                            flesh to stone statuary, repairing metal damage,
                            flying).
                        </div>
                    </div>
                </div>

                {/* THE SPELL DESCRIPTION TEMPLATE MATRICES */}
                <div className="mt-2 border-t border-dashed border-purple-900/10 pt-4">
                    <span className="font-sans font-black text-[9px] uppercase text-purple-955 tracking-wider block mb-2">
                        SPELL DATA STRUCTURE & METADATA HEADERS
                    </span>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 font-mono text-[10px] text-neutral-700 leading-normal">
                        <div className="border border-purple-300/40 p-2 rounded-xs">
                            <span className="text-purple-900 font-bold block uppercase text-[8px] tracking-wider">
                                SPELL NAME:
                            </span>
                            Indicates the common recognition label of the spell.
                        </div>

                        <div className="border border-purple-300/40 p-2 rounded-xs">
                            <span className="text-purple-900 font-bold block uppercase text-[8px] tracking-wider">
                                LEVEL (0-6):
                            </span>
                            Gives relative power. Technomancer or Mystic level
                            bounds.
                        </div>

                        <div className="border border-purple-300/40 p-2 rounded-xs">
                            <span className="text-purple-900 font-bold block uppercase text-[8px] tracking-wider">
                                CASTING TIME:
                            </span>
                            Standard action, 1 round, or 10-minute long rituals.
                        </div>

                        <div className="border border-purple-300/40 p-2 rounded-xs">
                            <span className="text-purple-900 font-bold block uppercase text-[8px] tracking-wider">
                                RANGE increment:
                            </span>
                            Personal, touch, close, medium, or 400ft+ long
                            zones.
                        </div>

                        <div className="border border-purple-300/40 p-2 rounded-xs">
                            <span className="text-purple-900 font-bold block uppercase text-[8px] tracking-wider">
                                AREA / TARGETS:
                            </span>
                            Cone, burst, cylinder, or specific biological
                            targets.
                        </div>

                        <div className="border border-purple-300/40 p-2 rounded-xs">
                            <span className="text-purple-900 font-bold block uppercase text-[8px] tracking-wider">
                                SAVING THROW & SR:
                            </span>
                            Will, Fort, Reflex saves. Spell Resistance checks.
                        </div>
                    </div>
                </div>

                {/* CASTING TIMES EXPLAINED */}
                <div className="bg-purple-50/20 border border-purple-200/50 p-3 rounded-xs font-serif text-[11px] leading-relaxed text-neutral-700 mt-1">
                    <strong className="font-sans font-bold uppercase text-purple-900 text-[9px] tracking-wider block mb-1">
                        CASTING TIMES & CONSECUTIVE FOCUS GEOMETRY (PAGE 334)
                    </strong>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <p>
                            <strong>1 Standard Action:</strong> Casts instantly
                            during your initiative turn, resolved immediately
                            inside combat rounds.
                        </p>
                        <p>
                            <strong>1 Round:</strong> Full round action. Spell
                            materializes just before the beginning of your next
                            turn. Must maintain continuous concentration.
                        </p>
                        <p>
                            <strong>1 Minute or More:</strong> Takes exactly 10
                            consecutive, uninterrupted rounds of action. Taking
                            damage or losing focus instantly causes the spell to
                            fail.
                        </p>
                    </div>
                </div>
            </div>

            {/* ================= SECTION 3: MYSTIC SPELL LISTS (MIMICKING IMAGES 1, 2) ================= */}
            <div className="border-2 border-purple-950/20 bg-white p-5 rounded-xs shadow-xs flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-purple-900/30 pb-2">
                    <Wand2 className="w-5 h-5 text-purple-700" />
                    <h4 className="font-sans font-black text-sm text-purple-950 uppercase tracking-wider">
                        SEC. 3: MYSTIC CLASS SPELL REGISTRATION (0-LEVEL TO
                        6TH-LEVEL)
                    </h4>
                </div>

                <p className="font-serif italic text-[11px] text-neutral-600 mt-[-6px]">
                    Mystics harness connection grids, casting biological and
                    psychic spells. Below is the complete registration of all
                    Mystic school spells and parameters:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Object.entries(MYSTIC_SPELLS).map(
                        ([tierName, spellArray]) => (
                            <div
                                key={tierName}
                                className="border border-purple-905/15 bg-purple-50/5 p-3 rounded-xs">
                                <span className="font-sans font-black text-[10px] text-purple-900 tracking-wider block border-b border-purple-200 pb-1 mb-2 font-mono uppercase bg-purple-50/40 p-1 rounded-sm">
                                    {tierName}
                                </span>
                                <div className="flex flex-col gap-2">
                                    {spellArray.map((sp, idx) => (
                                        <div
                                            key={idx}
                                            className="text-neutral-900 text-[11px] leading-tight flex flex-col gap-0.5">
                                            <span className="font-sans font-extrabold text-[#7e22ce] hover:text-purple-950 flex items-center justify-between">
                                                {sp.name}
                                                {sp.resolve && (
                                                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.1 bg-[#fef08a] border border-yellow-500 rounded text-yellow-900 uppercase">
                                                        Resolve
                                                    </span>
                                                )}
                                            </span>
                                            <p className="font-serif text-neutral-650 text-[10.5px] leading-snug pl-1 border-l border-neutral-200">
                                                {sp.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ),
                    )}
                </div>
            </div>

            {/* ================= SECTION 4: TECHNOMANCER SPELL LISTS (MIMICKING IMAGES 3, 4) ================= */}
            <div className="border-2 border-purple-950/20 bg-white p-5 rounded-xs shadow-xs flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-purple-900/30 pb-2">
                    <Cpu className="w-5 h-5 text-purple-700" />
                    <h4 className="font-sans font-black text-sm text-purple-950 uppercase tracking-wider">
                        SEC. 4: TECHNOMANCER CLASS SPELL REGISTRATION (0-LEVEL
                        TO 6TH-LEVEL)
                    </h4>
                </div>

                <p className="font-serif italic text-[11px] text-neutral-600 mt-[-6px]">
                    Technomancers weave code and magical algorithms, casting
                    hack spells. Below is the complete registration of all
                    Technomancer spells:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Object.entries(TECHNOMANCER_SPELLS).map(
                        ([tierName, spellArray]) => (
                            <div
                                key={tierName}
                                className="border border-purple-905/15 bg-purple-50/5 p-3 rounded-xs">
                                <span className="font-sans font-black text-[10px] text-purple-900 tracking-wider block border-b border-purple-200 pb-1 mb-2 font-mono uppercase bg-purple-50/40 p-1 rounded-sm">
                                    {tierName}
                                </span>
                                <div className="flex flex-col gap-2">
                                    {spellArray.map((sp, idx) => (
                                        <div
                                            key={idx}
                                            className="text-neutral-900 text-[11px] leading-tight flex flex-col gap-0.5">
                                            <span className="font-sans font-extrabold text-[#7e22ce] hover:text-purple-950 flex items-center justify-between">
                                                {sp.name}
                                                {sp.resolve && (
                                                    <span className="text-[7.5px] font-bold font-mono px-1 py-0.1 bg-[#fef08a] border border-yellow-500 rounded text-yellow-900 uppercase">
                                                        Resolve
                                                    </span>
                                                )}
                                            </span>
                                            <p className="font-serif text-neutral-650 text-[10.5px] leading-snug pl-1 border-l border-neutral-200">
                                                {sp.desc}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ),
                    )}
                </div>
            </div>

            {/* ================= SECTION 5: DETAILED SPELL DESCRIPTIONS (MIMICKING IMAGES 5, 6, 7) ================= */}
            <div className="border-2 border-purple-950/20 bg-white p-5 rounded-xs shadow-xs flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-purple-900/30 pb-2">
                    <BookOpen className="w-5 h-5 text-purple-700" />
                    <h4 className="font-sans font-black text-sm text-purple-950 uppercase tracking-wider">
                        SEC. 5: DETAILED REVOLUTIONS OF RECOGNIZED SPELL
                        DESCRIPTIONS
                    </h4>
                </div>

                <p className="font-serif italic text-[11px] text-neutral-600 mt-[-6px]">
                    The following spells represent advanced cosmological
                    formulas of the core rules, detailing casting requirements,
                    saving throws, spell resistances, and full text outcomes
                    parsed verbatim from Image archives:
                </p>

                {/* DETAILS GRID */}
                <div className="flex flex-col gap-6">
                    {DETAILED_SPELLS.map((sp, idx) => (
                        <div
                            key={idx}
                            className="border border-purple-200 p-4 rounded-sm bg-[#FCFBF9] shadow-2xs font-sans">
                            {/* SPELL CORE HEADER */}
                            <div className="flex justify-between items-center border-b-2 border-purple-900 pb-1.5 mb-3">
                                <div className="flex items-center gap-2">
                                    <h5 className="font-sans font-black text-sm md:text-base text-purple-950 tracking-tight leading-none">
                                        {sp.name}
                                    </h5>
                                    <div className="flex gap-1">
                                        {sp.classIcons.map((cls, cIdx) => (
                                            <span
                                                key={cIdx}
                                                className={`text-[8px] font-mono font-black uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                                                    cls === 'mystic'
                                                        ? 'bg-fuchsia-50 border-fuchsia-350 text-fuchsia-800'
                                                        : 'bg-cyan-50 border-cyan-350 text-cyan-800'
                                                }`}>
                                                {cls}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="text-purple-900 font-mono text-xs font-bold uppercase">
                                    LEVEL {sp.level}
                                </div>
                            </div>

                            {/* SPECIFICATION SUBDATA */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-[10px] text-neutral-600 bg-purple-50/20 p-2.5 rounded-xs border border-purple-100 mb-3">
                                <div>
                                    <strong className="text-purple-950 uppercase text-[8px] block">
                                        School:
                                    </strong>
                                    <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                        {sp.school}
                                    </span>
                                </div>
                                <div>
                                    <strong className="text-purple-950 uppercase text-[8px] block">
                                        Casting Time:
                                    </strong>
                                    <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                        {sp.castingTime}
                                    </span>
                                </div>
                                <div>
                                    <strong className="text-purple-950 uppercase text-[8px] block">
                                        Range:
                                    </strong>
                                    <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                        {sp.range}
                                    </span>
                                </div>
                                {sp.targets && (
                                    <div>
                                        <strong className="text-purple-950 uppercase text-[8px] block">
                                            Targets:
                                        </strong>
                                        <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                            {sp.targets}
                                        </span>
                                    </div>
                                )}
                                {sp.effect && (
                                    <div>
                                        <strong className="text-purple-950 uppercase text-[8px] block">
                                            Effect:
                                        </strong>
                                        <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                            {sp.effect}
                                        </span>
                                    </div>
                                )}
                                {sp.area && (
                                    <div>
                                        <strong className="text-purple-950 uppercase text-[8px] block">
                                            Area:
                                        </strong>
                                        <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                            {sp.area}
                                        </span>
                                    </div>
                                )}
                                <div>
                                    <strong className="text-purple-950 uppercase text-[8px] block">
                                        Duration:
                                    </strong>
                                    <span className="font-sans text-[10.5px] font-bold text-neutral-805">
                                        {sp.duration}
                                    </span>
                                </div>
                                {sp.save && (
                                    <div className="md:col-span-1">
                                        <strong className="text-purple-950 uppercase text-[8px] block">
                                            Saving Throw & SR:
                                        </strong>
                                        <span className="font-sans text-[10.5px] text-red-900 font-black leading-tight block">
                                            {sp.save}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* MECHANICAL DESCRIPTION BODY */}
                            <div className="text-xs font-serif leading-relaxed text-neutral-850 whitespace-pre-line pl-1.5 border-l-2 border-purple-300">
                                {sp.text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
