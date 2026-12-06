import React from 'react'
import { BookOpen, Sparkles, Wand2, Cpu } from 'lucide-react'

interface SpellDetail {
    name: string
    classIcons: string[]
    level: string
    school: string
    castingTime: string
    range: string
    targets?: string
    area?: string
    effect?: string
    duration: string
    save?: string
    text: string
}

const EXTENDED_DETAILED_SPELLS: SpellDetail[] = [
    {
        name: 'JOLTING SURGE',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'evocation (electricity)',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one technological object, construct, or armored creature',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: yes',
        text: 'You touch a technological object, a construct, or a creature wearing metal armor or holding a modern technological weapon, sending a powerful electrical surge through it. This attack deals 4d6 electricity damage.\n\nIf you make a touch attack against a creature with KAC, you gain a +2 bonus to the attack roll if the target is wearing metal armor or carrying a technological weapon.',
    },
    {
        name: 'LIFE BUBBLE',
        classIcons: ['mystic', 'technomancer'],
        level: '1st',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one creature/level',
        duration: '24 hours/level (D)',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'You shell the target in a protective bubble of clean air and tolerable environmental pressures. The life bubble protects the target from the effects of vacuum, toxic atmospheres, extreme temperatures (hot or cold, but not direct energy attacks), underwater pressure, and radiation (low to medium zones).\n\nThe target does not need any additional environmental protection to survive in deep space while this spell is active.',
    },
    {
        name: 'KEEN SENSES',
        classIcons: ['mystic', 'technomancer'],
        level: '1st',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '1 minute/level',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'The subject gains low-light vision and a +2 enhancement bonus to Perception checks. If the subject already has low-light vision, its range of vision doubles in dim light conditions.',
    },
    {
        name: 'KNOCK',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one door, box, or chest, up to 30 sq. ft./level',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: 'The knock spell opens stuck, locked, or held doors, as well as doors protected by security seals. It also loosens welds, electromagnetic clamps, or physical deadbolts. Knock does not raise barred gates or solve security puzzles, but it temporarily bypasses electronic security or deadbolts.\n\nIn all cases, knock grants a +10 bonus to any Computers or Engineering check made to open the target door or container.',
    },
    {
        name: 'TOKEN SPELL',
        classIcons: ['mystic', 'technomancer'],
        level: '0-level',
        school: 'universal',
        castingTime: '1 standard action',
        range: '10 ft.',
        targets: 'see text',
        duration: '1 hour',
        save: 'none; Spell Resistance: no',
        text: 'You can perform simple magical effects of a very minor nature. This spell allows you to clean, dirty, warm, or cool raw objects up to 1 bulk. It can color, flavor, or perfume material for 1 hour. It can create small, harmless sensory effects, such as a spark of light, a puff of wind, or a faint scent. Token spell cannot deal damage or disrupt concentration.',
    },
    {
        name: 'TERRAFORM',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'transmutation',
        castingTime: '2 rounds',
        range: 'touch',
        area: '1-mile radius circle centered on the touched point',
        duration: 'permanent; see text',
        save: 'none; Spell Resistance: no',
        text: "You alter the local terrain, flora, climate, and atmosphere of a planetary sector. You can increase or decrease the temperature by up to two bands (e.g. from severe cold to moderate, or moderate to severe heat), adjust humidity, create or clear difficult terrain, and alter the atmosphere's composition to make it breathable for your species.\n\nThese shifts occur gradually over 24 hours. Once the duration completes, the changes are permanent unless overridden by another terraforming effect or natural ecological decay.",
    },
    {
        name: 'TONGUES',
        classIcons: ['mystic', 'technomancer'],
        level: '3rd',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '10 minutes/level',
        save: 'Will negates (harmless); Spell Resistance: no',
        text: 'This spell grants the touched creature the ability to speak and understand any spoken language, whether it is a modern language, ancient dialect, or alien dialect. It does not enable the target to read or write the language, only to speak and comprehend it orally.',
    },
    {
        name: 'TRANSFER CHARGE',
        classIcons: ['technomancer'],
        level: '0-level',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'two batteries or technological devices',
        duration: 'instantaneous',
        save: 'Will negates (harmless, object); Spell Resistance: yes (harmless, object)',
        text: 'You move charges between two batteries or devices. You can move any number of charges from a source battery/device to a destination battery/device. If the destination lacks the capacity to hold the transferred charges, any excess charges are lost. Both items must be touched simultaneously during casting.',
    },
    {
        name: 'TRUE SEEING',
        classIcons: ['mystic', 'technomancer'],
        level: '6th',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '1 minute/level',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'You confer the ability to see all things as they actually are. The target sees through normal and magical darkness, notices secret doors hidden by magic, sees invisible creatures or objects, sees through illusions, and sees the true form of polymorphed or transmuted creatures.',
    },
    {
        name: 'UNSEEN SERVANT',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'conjuration (creation)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'one invisible, mindless, shapeless servant',
        duration: '1 hour/level',
        save: 'none; Spell Resistance: no',
        text: 'An unseen servant is an invisible, mindless, shapeless force that performs simple, repetitive tasks at your command. It can fetch things, clean, fold clothes, light fires, or hold items. It has an effective Strength score of 2, can carry up to 20 lbs (or drag up to 100 lbs), and moves at a speed of 15 feet. It cannot attack or perform complex skill checks.',
    },
    {
        name: 'UNWILLING GUARDIAN',
        classIcons: ['technomancer'],
        level: '5th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one creature',
        duration: '1 round/level',
        save: 'Will negates; Spell Resistance: yes',
        text: 'You compel a target to shield you from combat damage. Whenever you would take damage from an attack or effect while the target is within 30 feet, you can expend a reaction to transfer half the damage to the target. Additionally, the target must stay within 30 feet of you if possible and cannot willingly attack you.',
    },
    {
        name: 'VEIL',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'illusion (shadow)',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        targets:
            'any number of creatures, no two of which can be more than 30 ft. apart',
        duration: '1 hour/level (D)',
        save: 'Will disbelief (if interacted with); Spell Resistance: yes',
        text: 'You instantly change the appearance of a group of creatures. You can make them look like different individuals, members of another species, or even animate objects like trees or crates. The illusion includes tactile, auditory, and olfactory elements, making the disguise highly convincing.',
    },
    {
        name: 'VISION',
        classIcons: ['mystic'],
        level: '6th',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'personal',
        targets: 'you',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: 'You ask a question about a person, place, or object. You must spend 1 Resolve Point. You receive a vision that explains the history, significance, or current state of the subject. The vision is always accurate but may be presented in symbolic or metaphorical terms.',
    },
    {
        name: 'WALL OF FIRE',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'evocation (fire)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        effect: 'opaque sheet of flame up to 20 ft. long/level or a ring of flame with a radius of up to 5 ft./2 levels',
        duration: '1 round/level (D)',
        save: 'none; Spell Resistance: yes',
        text: 'An immobile, vertical curtain of fire materializes. One side of the wall, chosen by you, sends forth waves of heat, dealing 2d6 fire damage to creatures within 10 feet and 1d6 fire damage to creatures within 20 feet.\n\nPassing through the wall deals 5d6 fire damage plus 1 damage per caster level (maximum +20). The wall provides total concealment to creatures on opposite sides.',
    },
    {
        name: 'WALL OF FORCE',
        classIcons: ['technomancer'],
        level: '5th',
        school: 'evocation (force)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'flat, vertical wall of force whose area is up to one 10-ft. square/level',
        duration: '1 round/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You create an invisible, vertical wall of solid force. The wall is completely immune to physical damage and most spells (including disintegrate, which destroys it immediately). It has hardness 30 and 20 Hit Points per caster level. It blocks physical objects and breath weapons, but spells and gaze attacks can pass through it unless they are force effects.',
    },
    {
        name: 'WALL OF STEEL',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'conjuration (creation)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'a solid steel wall up to one 10-ft. square/level',
        duration: 'permanent',
        save: 'none; Spell Resistance: no',
        text: 'You conjure a solid wall of steel sheets. The wall is 1 inch thick per 4 caster levels. It has hardness 15 and 45 Hit Points per inch of thickness. The wall must be anchored to solid supports (like a floor and ceiling) or it will fall over, potentially crushing creatures beneath it (dealing 5d6 bludgeoning damage, Reflex negates).',
    },
    {
        name: 'WAVES OF FATIGUE',
        classIcons: ['technomancer'],
        level: '5th',
        school: 'necromancy',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        area: 'cone-shaped spread',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: yes',
        text: 'Waves of negative energy sweep out from your outstretched hands, making all living creatures in the cone fatigued. This spell has no effect on constructs, undead, or creatures that are already fatigued.',
    },
    {
        name: 'WISH',
        classIcons: ['mystic', 'technomancer'],
        level: '6th',
        school: 'universal',
        castingTime: '1 standard action',
        range: 'see text',
        duration: 'see text',
        save: 'see text; Spell Resistance: yes',
        text: 'Wish is the mightiest spell a mortal caster can cast. By bending reality to your desires, you can duplicate any other spell of 5th level or lower, remove severe afflictions, resurrect a deceased creature without negative levels, or generate items worth up to 25,000 credits.\n\nCasting wish is extremely taxing and costs 2 Resolve Points.',
    },
    {
        name: 'WISP ALLY',
        classIcons: ['mystic'],
        level: '1st',
        school: 'evocation (light)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'wisp of light',
        duration: '1 round/level (D)',
        save: 'none; Spell Resistance: yes',
        text: "You create a small wisp of light that hovers near an enemy. The wisp illuminates the target, negating any concealment it has from darkness. Additionally, the wisp's erratic movements distract the target, granting your allies a +1 circumstance bonus to attack rolls against that enemy.",
    },
    {
        name: 'ZONE OF TRUTH',
        classIcons: ['mystic'],
        level: '2nd',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        area: '20-ft.-radius emanation',
        duration: '1 minute/level',
        save: 'Will negates; Spell Resistance: yes',
        text: 'Creatures within the zone cannot speak deliberate lies. An affected creature is aware of the zone and can choose to remain silent or speak in evasive half-truths, but any direct statement it makes must be the absolute truth.\n\nYou are aware of which creatures failed or succeeded their saving throws.',
    },
    {
        name: 'DISCHARGE, GREATER',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets:
            'multiple technological objects or constructs within a 30-ft. radius',
        duration: 'instantaneous or 1 round/level',
        save: 'Fortitude negates; Spell Resistance: yes',
        text: 'This functions like discharge, except it affects all technological objects, batteries, and constructs within a 30-foot radius. Affected batteries and devices lose all charges, and targeted constructs are staggered for 1 round per caster level on a failed save.',
    },
    {
        name: 'DISGUISE SELF',
        classIcons: ['mystic', 'technomancer'],
        level: '1st',
        school: 'illusion (glamer)',
        castingTime: '1 standard action',
        range: 'personal',
        targets: 'you',
        duration: '10 minutes/level (D)',
        save: 'none (or Will disbelief if interacted with); Spell Resistance: no',
        text: 'You make yourself look different, including your clothing, armor, and equipment. You can seem 1 foot taller or shorter, and thin, fat, or in between. You cannot change your body type (e.g. you must remain humanoid if you are humanoid).\n\nThe spell grants a +10 bonus to Disguise checks.',
    },
    {
        name: 'DISMISSAL',
        classIcons: ['mystic', 'technomancer'],
        level: '4th',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one extraplanar creature',
        duration: 'instantaneous',
        save: 'Will negates; Spell Resistance: yes',
        text: "You force an extraplanar creature back to its native plane. If the creature fails its Will save, it is instantly sent back. You can specify a particular plane if you are familiar with it, otherwise the destination is the creature's home plane.",
    },
    {
        name: 'DISPEL MAGIC, GREATER',
        classIcons: ['mystic', 'technomancer'],
        level: '5th',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets:
            'one spellcaster, creature, or object, or a 20-ft. radius area',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: 'This functions like dispel magic, except it can affect multiple spells. You can target a single creature or object to dispel all ongoing spells affecting it, or target an area to dispel the highest-level spell in effect for each creature/object within that area.',
    },
    {
        name: 'DISPLACEMENT',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'illusion (glamer)',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '1 round/level (D)',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: "The subject's light signature and coordinates shift slightly, making them appear to be 2 feet away from their actual position. This grants the subject total concealment (50% miss chance) against all attacks. True seeing bypasses this effect.",
    },
    {
        name: 'DIVINATION',
        classIcons: ['mystic'],
        level: '4th',
        school: 'divination',
        castingTime: '10 minutes',
        range: 'personal',
        targets: 'you',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: 'You ask a question about a specific proposed goal or course of action to be taken within 1 week. You must spend 1 Resolve Point. You have an 85% chance of receiving a useful, accurate reply from cosmic guides. The reply might be simple or cryptic.',
    },
    {
        name: 'DOMINATE PERSON',
        classIcons: ['mystic'],
        level: '5th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one humanoid creature',
        duration: '1 day/level',
        save: 'Will negates; Spell Resistance: yes',
        text: "You control the actions of any humanoid creature telepathically. You establish a telepathic link to the subject's mind. The target obeys your silent mental commands. If you force the subject to take an action against its nature, it receives a new saving throw with a +4 bonus to break the spell.",
    },
    {
        name: 'ENERGY RAY',
        classIcons: ['technomancer'],
        level: '0-level',
        school: 'evocation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'ray of energy',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: yes',
        text: "You fire a thin beam of energy from your hand. Resolve a ranged attack against the target's EAC. If you hit, the ray deals 1d3 damage. You choose the damage type when casting: acid, cold, electricity, or fire.",
    },
    {
        name: 'ENERVATION',
        classIcons: ['mystic'],
        level: '4th',
        school: 'necromancy',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'black ray',
        duration: 'instantaneous (negative levels last 1 hour/level)',
        save: 'none; Spell Resistance: yes',
        text: "You point your finger and fire a ray of dark negative energy. You must succeed at a ranged touch attack against the target's EAC. If you hit, the target immediately gains 1d4 temporary negative levels. Negative levels reduce Hit Points, Stamina, and key checks.",
    },
    {
        name: 'ENSHRINING REFUGE',
        classIcons: ['mystic'],
        level: '6th',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one creature',
        duration: '1 hour/level (D)',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'You encase the target in a shimmering sphere of protective force. The target is entirely immune to all attacks, damage, and hostile spell effects. While encased, the target cannot attack, cast spells, or interact with external targets, but can exist completely safely.',
    },
    {
        name: 'ENTROPIC GRASP',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one object or construct',
        duration: '1 round/level',
        save: 'Fortitude negates (object); Spell Resistance: yes',
        text: 'Your hands flow with entropic decomposition. With a successful melee touch attack, you decay a construct or nonmagical manufactured item once per round for the duration of the spell, dealing 3d6 damage that bypasses hardness.',
    },
    {
        name: 'ERASE',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'writing on up to two pages or one computer screen',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: no',
        text: 'You instantly erase writings of either a magical or mundane nature. It can remove computer logs, ink on parchment, or etched characters on steel. It has no effect on major database archives or living minds.',
    },
    {
        name: 'ETHEREAL JAUNT',
        classIcons: ['mystic', 'technomancer'],
        level: '6th',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'personal',
        targets: 'you',
        duration: '1 round/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You step onto the Ethereal Plane, becoming insubstantial and invisible to creatures on the Material Plane. You can move in any direction (including up or down through solid ground or walls, though they are treated as difficult terrain). You cannot attack or cast spells on Material Plane targets.',
    },
    {
        name: 'FATIGUE',
        classIcons: ['mystic'],
        level: '0-level',
        school: 'necromancy',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '1 round/level',
        save: 'Fortitude negates; Spell Resistance: yes',
        text: "With a touch, you siphon structural energy from the target's muscles, making them fatigued. A fatigued creature takes a -2 penalty to Strength and Dexterity and cannot run or charge.",
    },
    {
        name: 'FEAR',
        classIcons: ['mystic'],
        level: '1st',
        school: 'enchantment (compulsion, mind-affecting, fear)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one or more creatures',
        duration: '1d4 rounds or 1 minute; see text',
        save: 'Will partial; Spell Resistance: yes',
        text: 'This spell invokes terrifying nightmares or psychic dread in the targets. Depending on the spell slot used, targets might be shaken (taking a -2 penalty to checks and attacks), frightened (forced to flee), or panicked (fleeing at top speed, dropping held items).',
    },
    {
        name: 'FEEBLEMIND',
        classIcons: ['mystic'],
        level: '5th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one creature',
        duration: 'permanent',
        save: 'Will negates; Spell Resistance: yes',
        text: "The target's mental faculties are completely shattered. Its Intelligence and Charisma scores drop to 1. The subject cannot cast spells, use technological interfaces, or communicate coherently. Break enchantment, miracle, or wish can cure this effect.",
    },
    {
        name: 'FLESH TO STONE',
        classIcons: ['mystic'],
        level: '6th',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one organic creature',
        duration: 'permanent',
        save: 'Fortitude negates; Spell Resistance: yes',
        text: 'The subject is turned into a lifeless stone statue. If the statue is chipped or broken, any damage is sustained if the creature is returned to its normal state with stone to flesh. Only organic targets can be affected.',
    },
    {
        name: 'FOG CLOUD',
        classIcons: ['mystic', 'technomancer'],
        level: '2nd',
        school: 'conjuration (creation)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        effect: 'fog spreads in a 20-ft. radius, 20 ft. high',
        duration: '10 minutes/level',
        save: 'none; Spell Resistance: no',
        text: 'A bank of heavy, wet fog rolls in, completely obscuring all sight beyond 5 feet. Creatures within 5 feet have concealment (20% miss chance), while creatures farther away have total concealment (50% miss chance).',
    },
    {
        name: 'FORCE BLAST',
        classIcons: ['mystic'],
        level: '2nd',
        school: 'evocation (force)',
        castingTime: '1 standard action',
        range: '30 ft.',
        area: 'cone-shaped blast',
        duration: 'instantaneous',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: 'A wave of invisible force blasts outwards. It deals 2d6 force damage to all creatures in the cone. Additionally, any creature in the area that fails its Fortitude save is bull rushed (knocked back 5 feet and prone).',
    },
    {
        name: 'GHOST SOUND',
        classIcons: ['mystic', 'technomancer'],
        level: '0-level',
        school: 'illusion (figment)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'illusory sounds',
        duration: '1 round/level (D)',
        save: 'Will disbelief; Spell Resistance: no',
        text: 'You create minor illusory sounds that can rise and fall in volume. You can mimic footsteps, whispers, music, or a tech alarm. The noise level can equal up to four normal human voices per caster level.',
    },
    {
        name: 'GRAVE WORDS',
        classIcons: ['mystic'],
        level: '0-level',
        school: 'necromancy',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one corpse',
        duration: '1 minute',
        save: 'none; Spell Resistance: no',
        text: "You force a dead corpse to babble incoherently. You can ask any question, but the deceased's soul is gone, so the physical remains only regurgitate random, disjointed words from the corpse's memories.",
    },
    {
        name: 'GRAVITATIONAL SINGULARITY',
        classIcons: ['mystic', 'technomancer'],
        level: '6th',
        school: 'evocation (force)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        effect: '5-ft.-radius sphere representing a gravity well',
        duration: '1 round/level',
        save: 'Reflex partial; Spell Resistance: yes',
        text: 'You materialize a micro-singularity of infinite density. All creatures and loose items within 30 feet are pulled toward the center. Any creature entering the singularity takes 12d6 crushing damage per round.',
    },
    {
        name: 'GREASE',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'conjuration (creation)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        area: 'one 10-ft. square or one object',
        duration: '1 minute/level (D)',
        save: 'Reflex partial; Spell Resistance: no',
        text: 'A slick pool of grease covers a 10-foot square. Any creature in the area must succeed at a Reflex save or fall prone. A creature walking across the grease must succeed at an Acrobatics check. If cast on an object, the holder must save or drop it.',
    },
    {
        name: 'HANDY JUNKBOT',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 round',
        range: 'touch',
        targets: '1 bulk of electronic scrap',
        duration: '1 round/level',
        save: 'none; Spell Resistance: no',
        text: 'You shape scrap metal and circuitry into a flying, four-wheeled junkbot that can perform technical tasks. It uses your skill bonuses for Computers, Engineering, Piloting, and Sleight of Hand, acting at your telepathic command.',
    },
    {
        name: 'HEALING JUNKBOT',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 round',
        range: 'touch',
        targets: '1 bulk of electronic and medical scrap',
        duration: '1 round/level',
        save: 'none; Spell Resistance: no',
        text: 'Similar to handy junkbot, this construct is packed with medical supplies. It can suture wounds, administer serums, or slide unconscious allies to safety. It uses your Medicine skill bonus and moves at speed of 30 feet.',
    },
    {
        name: 'HEAT LEECH',
        classIcons: ['technomancer'],
        level: '5th',
        school: 'evocation (cold)',
        castingTime: '1 standard action',
        range: '60 ft.',
        area: 'cone-shaped spread',
        duration: 'instantaneous',
        save: 'Reflex half; Spell Resistance: yes',
        text: 'You drain thermal energy from the area, dealing 13d8 cold damage to all living creatures in the cone. Nonliving objects and constructs are unaffected, but ambient moisture immediately freezes into frost.',
    },
    {
        name: 'HOLD MONSTER',
        classIcons: ['mystic'],
        level: '4th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one living creature',
        duration: '1 round/level (D)',
        save: 'Will negates; Spell Resistance: yes',
        text: 'This functions like hold person, except it can target any living creature, regardless of its species or anatomical structure. The creature is completely paralyzed for the duration.',
    },
    {
        name: 'HOLD PORTAL',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'abjuration',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one gate, door, or electronic valve',
        duration: '1 minute/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You magically seal a door, hatch, or electronic valve. Computers or physical lockpicking suffer a -10 penalty to open the portal. A knock spell or dispel magic instantly ends this lock.',
    },
    {
        name: 'HOLOGRAM MEMORY',
        classIcons: ['mystic'],
        level: '3rd',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '1 minute/level',
        save: 'Will negates; Spell Resistance: yes',
        text: "You extract a specific, short memory from a creature's brain and project it visually as a high-fidelity hologram. Nearby observers can view and hear the memory as it happened.",
    },
    {
        name: 'HOLOGRAPHIC IMAGE',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'illusion (figment)',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        effect: 'visual hologram',
        duration: 'concentration + 3 rounds; see text',
        save: 'Will disbelief; Spell Resistance: no',
        text: 'You create a visual illusion of any object, creature, or scene. Depending on the slot level, the hologram can include synchronized sounds, thermal signatures, realistic scents, and follow pre-programmed logic scripts.',
    },
    {
        name: 'HOLOGRAPHIC TERRAIN',
        classIcons: ['technomancer'],
        level: '5th',
        school: 'illusion (figment)',
        castingTime: '10 minutes',
        range: 'long (400 ft. + 40 ft./level)',
        area: 'up to one 100-ft. cube/level (S)',
        duration: '1 day/level (D)',
        save: 'Will disbelief; Spell Resistance: no',
        text: 'You envelope a massive sector in an illusion that alters the visual, auditory, olfactory, and thermal properties of the terrain. Mountains look like lakes, steel facilities look like desert sands.',
    },
    {
        name: 'HURL FORCEDISK',
        classIcons: ['mystic'],
        level: '2nd',
        school: 'evocation (force)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one or more creatures',
        duration: 'instantaneous',
        save: 'none; Spell Resistance: yes',
        text: "You manifest a spinning disc of force and hurl it. Resolve a ranged attack against the target's EAC. On a hit, it deals 3d6 force damage, then bounces to hit up to two other targets for 2d6 damage.",
    },
    {
        name: 'IDENTIFY',
        classIcons: ['mystic', 'technomancer'],
        level: '1st',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one object',
        duration: 'instantaneous',
        save: 'Will negates (harmless, object); Spell Resistance: yes (harmless, object)',
        text: 'This spell grants you a +10 insight bonus on Mysticism and Engineering checks made to identify the properties of magical or technological devices. It does not work on unique celestial artifacts.',
    },
    {
        name: 'IMPLANT DATA',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'computers or digital storage devices',
        duration: 'permanent',
        save: 'none; Spell Resistance: no',
        text: 'You touch an electronic computer interface or storage drive, instantly injecting several gigabytes of encrypted or hidden binary data. The files cannot be deleted except by a DC 25 Computers wipe.',
    },
    {
        name: 'INFLICT PAIN',
        classIcons: ['mystic'],
        level: '2nd',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: '1 round/level',
        save: 'Will partial; Spell Resistance: yes',
        text: "You overload the target's pain receptors with bio-neural feedback. It suffers a -2 penalty to attack rolls, AC, skill checks, and saves. On a successful Will save, the duration is reduced to 1 round.",
    },
    {
        name: 'INFLICT PAIN, MASS',
        classIcons: ['mystic'],
        level: '6th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets:
            'one creature/level, no two of which can be more than 30 ft. apart',
        duration: '1 round/level',
        save: 'Will partial; Spell Resistance: yes',
        text: 'This functions like inflict pain, except it affects multiple targets simultaneously. Each target is wracked with excruciating neural spasms.',
    },
    {
        name: 'INJECT NANOBOTS',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one living creature or technological construct',
        duration: '1 round/level',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: 'You touch a target, injecting a microscopic swarm of aggressive nanobots. It deals 4d8 piercing damage and confuses the target. A successful Fortitude save halves damage and negates the confusion.',
    },
    {
        name: 'INSTANT VIRUS',
        classIcons: ['technomancer'],
        level: '3rd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one computer, network, or robot construct',
        duration: 'instantaneous',
        save: 'Fortitude negates (construct); Spell Resistance: yes',
        text: 'You beam a highly virulent digital worm. Affected targets immediately suffer a malfunction. Robot constructs are staggered for 1d4 rounds and take 4d10 system integrity damage.',
    },
    {
        name: 'INTERPLANETARY TELEPORT',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'conjuration (teleportation)',
        castingTime: '1 standard action',
        range: 'interplanetary',
        targets: 'you and touched objects or willing creatures up to 500 lbs',
        duration: 'instantaneous',
        save: 'none or Will negates; Spell Resistance: no or yes',
        text: 'You transport yourself and passengers instantly across interplanetary space. You must spend 1 Resolve Point. If you do not have coordinates or a clear image of the landing zone, you can go off-course.',
    },
    {
        name: 'INVISIBILITY, GREATER',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'illusion (glamer)',
        castingTime: '1 standard action',
        range: 'personal or touch',
        targets: 'you or one creature touched',
        duration: '1 round/level (D)',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'This functions like invisibility, except it does not end if the subject attacks or casts a hostile spell. The subject remains completely hidden from standard optical senses.',
    },
    {
        name: 'INVISIBILITY, MASS',
        classIcons: ['technomancer'],
        level: '6th',
        school: 'illusion (glamer)',
        castingTime: '1 standard action',
        range: 'long (400 ft. + 40 ft./level)',
        targets: 'any number of creatures within 30 ft. of one another',
        duration: '1 minute/level (D)',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'This functions like invisibility, turning any number of allies within a 30-foot circle invisible simultaneously. If any individual target attacks, their personal invisibility ends.',
    },
    {
        name: 'IRRADIATE',
        classIcons: ['mystic', 'technomancer'],
        level: '3rd',
        school: 'conjuration (creation)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        area: '10-ft.-radius spread',
        duration: 'instantaneous',
        save: 'Fortitude partial; Spell Resistance: no',
        text: 'You flood the target area with deadly radioactive particles, instantly creating a severe radiation zone. Creatures in the area must succeed at a Fortitude save or suffer acute radiation sickness.',
    },
    {
        name: 'MIRACLE',
        classIcons: ['mystic'],
        level: '6th',
        school: 'universal',
        castingTime: '1 standard action',
        range: 'see text',
        duration: 'see text',
        save: 'see text; Spell Resistance: yes',
        text: 'You supplicate the cosmos or your patron deity to perform a miracle. It costs 2 Resolve Points. It can duplicate any other allied spell of 5th level or lower, heal entire squads, or re-weave fate.',
    },
    {
        name: 'MIRROR IMAGE',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'illusion (figment)',
        castingTime: '1 standard action',
        range: 'personal',
        targets: 'you',
        duration: '1 minute/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You create 1d4 + 1 illusory duplicates of yourself that mimic your movements exactly. When an attack is made against you, there is a chance it hits a duplicate instead, destroying it.',
    },
    {
        name: 'MISLEAD',
        classIcons: ['technomancer'],
        level: '5th',
        school: 'illusion (glamer, figment)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'you become invisible and an illusory double appears',
        duration: '1 round/level (D)',
        save: 'Will disbelief (double); Spell Resistance: no',
        text: 'You instantly become invisible as if by greater invisibility, and a solid, realistic duplicate of yourself appears simultaneously. The duplicate can walk, run, talk, and draw fire.',
    },
    {
        name: 'MODIFY MEMORY',
        classIcons: ['mystic'],
        level: '5th',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 round',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: 'permanent',
        save: 'Will negates; Spell Resistance: yes',
        text: "You alter up to 5 minutes of the target's memories. You can erase, insert, or slightly modify their memory of an event. This requires close concentration and can be undone with psychic surgery.",
    },
    {
        name: 'DEEP SLUMBER',
        classIcons: ['mystic'],
        level: '3rd',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one or more creatures in a 10-ft. radius burst',
        duration: '1 minute/level',
        save: 'Will negates; Spell Resistance: yes',
        text: 'You send a localized bio-neural wave that puts a group of living creatures whose CRs total 8 or less into a deep sleep. Sleepers can be awakened with a standard action nudge or by taking damage.',
    },
    {
        name: 'DESTRUCTION PROTOCOL',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one technological construct',
        duration: '1 round/level',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: 'You override the internal logic gates of a technological construct, forcing it to enter combat extermination mode. The construct must attack the targets you designate or the nearest hostile entity.',
    },
    {
        name: 'DETECT AFFLICTION',
        classIcons: ['mystic', 'technomancer'],
        level: '0-level',
        school: 'divination',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one creature or object',
        duration: 'concentration, up to 1 minute/level',
        save: 'none; Spell Resistance: no',
        text: 'You detect if a creature or object has been poisoned, carries a disease, is cursed, or suffers from a similar biological or magical affliction. It reveals the exact nature of the affliction.',
    },
    {
        name: 'DETECT MAGIC',
        classIcons: ['mystic', 'technomancer'],
        level: '0-level',
        school: 'divination',
        castingTime: '1 standard action',
        range: '60 ft.',
        area: 'cone-shaped emanation',
        duration: 'concentration, up to 1 minute/level',
        save: 'none; Spell Resistance: no',
        text: 'You detect the presence of magical auras within a 60-foot cone. Concentrating for multiple rounds reveals the number of auras, their locations, and the schools of magic or caster levels.',
    },
    {
        name: 'DETECT RADIATION',
        classIcons: ['mystic', 'technomancer'],
        level: '1st',
        school: 'divination',
        castingTime: '1 standard action',
        range: '120 ft.',
        area: 'cone-shaped emanation',
        duration: 'concentration, up to 10 minutes/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You detect the presence and strength of radiation within a 120-foot cone, dividing results into low, medium, high, or severe zones. This is vital for deep space expeditions.',
    },
    {
        name: 'DETECT TECH',
        classIcons: ['technomancer'],
        level: '1st',
        school: 'divination',
        castingTime: '1 standard action',
        range: '60 ft.',
        area: 'cone-shaped emanation',
        duration: 'concentration, up to 10 minutes/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You locate running technological devices, active computers, or items with batteries within a 60-foot cone. Concentrating allows you to read charge levels or identify models.',
    },
    {
        name: 'DETECT THOUGHTS',
        classIcons: ['mystic'],
        level: '1st',
        school: 'divination (mind-affecting)',
        castingTime: '1 standard action',
        range: '60 ft.',
        area: 'cone-shaped emanation',
        duration: 'concentration, up to 1 minute/level (D)',
        save: 'Will negates (see text); Spell Resistance: no',
        text: 'You scan for mental activity, reading surface thoughts. Targets receive a Will save if you attempt to probe deeper into their subconscious or extract specific details.',
    },
    {
        name: 'DISCERN LIES',
        classIcons: ['mystic'],
        level: '4th',
        school: 'divination (mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets:
            'up to one creature/level, no two of which can be more than 30 ft. apart',
        duration: 'concentration, up to 1 round/level',
        save: 'Will negates; Spell Resistance: no',
        text: 'You look past deception. You immediately discern whether any statement uttered in your presence by the targets contains a deliberate, conscious lie or is entirely truthful.',
    },
    {
        name: 'MIND LINK',
        classIcons: ['mystic'],
        level: '1st',
        school: 'divination (mind-affecting)',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one living creature',
        duration: 'instantaneous',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'You establish an instantaneous mental connection, transferring up to 10 minutes of technical or personal memory, maps, or feelings in a single split-second burst.',
    },
    {
        name: 'MIND PROBE',
        classIcons: ['mystic'],
        level: '4th',
        school: 'divination (mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: 'concentration, up to 1 round/level (D)',
        save: 'Will negates; Spell Resistance: yes',
        text: "You drill deep into the subject's mind. Each round, you can ask one question, and the target's mind replies with an image or details. The target can attempt a Will save to feed you a lie.",
    },
    {
        name: 'CREATION',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'conjuration (creation)',
        castingTime: '1 minute',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'one nonmagical object up to 1 cu. ft./level',
        duration: '1 hour/level',
        save: 'none; Spell Resistance: no',
        text: 'You draw elemental carbon and matter from space to materialize a temporary solid object (vegetable matter for 4th level, mineral matter for 5th level). It cannot be used as currency.',
    },
    {
        name: 'CRUSH SKULL',
        classIcons: ['mystic'],
        level: '5th',
        school: 'evocation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one living creature',
        duration: 'instantaneous',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: "You exert crushing gravity or kinetic pressure directly on a target's head. The target takes 18d8 bludgeoning damage. A successful Fortitude save halves the damage.",
    },
    {
        name: 'DANCING LIGHTS',
        classIcons: ['technomancer'],
        level: '0-level',
        school: 'evocation (light)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        effect: 'up to four hovering lights, or a single glowing form',
        duration: '1 minute (D)',
        save: 'none; Spell Resistance: no',
        text: 'You create up to four floating lights that resemble lanterns or glowing spheres. They move at your mental direction (up to 100 feet per round) and illuminate a 20-foot radius.',
    },
    {
        name: 'DARKVISION',
        classIcons: ['mystic', 'technomancer'],
        level: '2nd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'creature touched',
        duration: '1 hour/level',
        save: 'Will negates (harmless); Spell Resistance: yes (harmless)',
        text: 'The subject gains the ability to see up to 60 feet in total darkness. Darkvision is black-and-white only, but otherwise allows normal navigation in zero-light sectors.',
    },
    {
        name: 'DAZE',
        classIcons: ['mystic', 'technomancer'],
        level: '0-level',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one humanoid creature of CR 3 or lower',
        duration: '1 round',
        save: 'Will daze; Spell Resistance: yes',
        text: "You stun a humanoid target's synapses, making them dazed (unable to take actions, but suffer no AC penalties) for exactly 1 round. It has no effect on higher-CR targets.",
    },
    {
        name: 'DAZE MONSTER',
        classIcons: ['mystic', 'technomancer'],
        level: '2nd',
        school: 'enchantment (compulsion, mind-affecting)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        targets: 'one living creature of CR 5 or lower',
        duration: '1 round',
        save: 'Will daze; Spell Resistance: yes',
        text: 'This functions like daze, except it can affect any living creature of CR 5 or less, regardless of its biological or creature type.',
    },
    {
        name: 'LOGIC BOMB',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'abjuration',
        castingTime: '10 minutes',
        range: 'touch',
        targets: 'one computer system or terminal',
        duration: 'permanent until triggered',
        save: 'Reflex half (see text); Spell Resistance: yes',
        text: 'You install a magical trap in a computer system. The next creature that attempts an unauthorized access and fails triggers a logic bomb, dealing 6d6 energy damage to the hacker.',
    },
    {
        name: 'MAKE WHOLE',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        targets: 'one object or construct',
        duration: 'instantaneous',
        save: 'Will negates (harmless, object); Spell Resistance: yes (harmless, object)',
        text: 'This functions like mending, except it heals 5d6 Hit Points to an object or construct, repairs destroyed technological systems, and can weld broken items cleanly.',
    },
    {
        name: 'MENDING',
        classIcons: ['technomancer'],
        level: '0-level',
        school: 'transmutation',
        castingTime: '1 standard action',
        range: 'touch',
        targets: 'one object or construct of up to 1 bulk',
        duration: 'instantaneous',
        save: 'Will negates (harmless, object); Spell Resistance: yes (harmless, object)',
        text: 'You patch minor structural flaws or weld metallic breaks, restoring 1d4 Hit Points to a targeted item or mechanical construct. It cannot restore magic items or major ruins.',
    },
    {
        name: 'MICROBOT ASSAULT',
        classIcons: ['technomancer'],
        level: '2nd',
        school: 'conjuration (creation)',
        castingTime: '1 standard action',
        range: 'close (25 ft. + 5 ft./2 levels)',
        effect: 'swarm of microbots filling a 10-ft. square',
        duration: '1 round/level (D)',
        save: 'none; Spell Resistance: no',
        text: 'You materialize a dense cloud of crawling, flying microbots. They swarm creatures in the area, dealing 1d6 piercing damage and distracting them, impeding casting or technical actions.',
    },
    {
        name: 'CORROSIVE HAZE',
        classIcons: ['technomancer'],
        level: '4th',
        school: 'evocation (acid)',
        castingTime: '1 standard action',
        range: 'medium (100 ft. + 10 ft./level)',
        effect: 'fog spreads in a 20-ft. radius, 20 ft. high',
        duration: '1 round/level (D)',
        save: 'Fortitude partial; Spell Resistance: yes',
        text: 'You materialize a dense green bank of metal-eating acid vapour. Any creature starting its turn in the haze takes 4d8 acid damage and has its gear structurally weakened. A successful Fortitude save halves the damage.\n\nNonliving metallic structural barriers and electronic panels suffer double damage.',
    },
]

export default function MagicSpellsExtendedRegistry() {
    return (
        <div
            className="border-4 border-double border-purple-950 p-4 sm:p-6 bg-[#FCFBF9] shadow-[4px_4px_0px_rgba(147,51,234,1)] flex flex-col gap-6 text-neutral-900 mt-6"
            id="magic-spells-extended-registry-container">
            <div className="border-b-4 border-purple-900 pb-4 flex justify-between items-start font-sans">
                <div className="flex flex-col gap-1">
                    <span className="text-purple-800 text-[10px] font-mono font-black tracking-widest uppercase block">
                        RULES ENGINE REGISTER // EXTENDED DATABASE // ADDENDUM
                        X-2
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-purple-950">
                        ADVANCED MAGIC COUPLINGS & EXPERIMENTAL FORMULAS
                    </h3>
                </div>
                <div className="bg-purple-50 border-4 border-purple-800 h-12 w-12 flex items-center justify-center shrink-0 font-mono text-sm font-black text-purple-955 shadow-sm">
                    X.B
                </div>
            </div>

            <p className="font-serif italic text-xs md:text-sm text-neutral-850 bg-[#faf5ff] border-l-4 border-purple-600 p-4 leading-relaxed mt-[-4px]">
                This additional directory contains advanced registers of mystic
                and technomantic spells. It provides complete, non-interactive,
                detailed rule text, including casting variables, mechanical
                boundaries, and saving parameters as recorded in core archives.
            </p>

            {/* DETAILS GRID */}
            <div className="flex flex-col gap-6" id="extended-spells-list">
                {EXTENDED_DETAILED_SPELLS.map((sp, idx) => (
                    <div
                        key={idx}
                        className="border border-purple-200 p-4 rounded-sm bg-[#FCFBF9] shadow-2xs font-sans">
                        {/* SPELL CORE HEADER */}
                        <div className="flex justify-between items-center border-b-2 border-purple-900 pb-1.5 mb-3">
                            <div className="flex items-center gap-2">
                                <h5 className="font-sans font-black text-sm md:text-base text-purple-955 tracking-tight leading-none">
                                    {sp.name}
                                </h5>
                                <div className="flex gap-1">
                                    {sp.classIcons.map((cls, cIdx) => (
                                        <span
                                            key={cIdx}
                                            className={`text-[8px] font-mono font-black uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                                                cls === 'mystic'
                                                    ? 'bg-fuchsia-50 border-fuchsia-300 text-fuchsia-800'
                                                    : 'bg-cyan-50 border-cyan-300 text-cyan-800'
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
                                <span className="font-sans text-[10.5px] font-bold text-neutral-800">
                                    {sp.duration}
                                </span>
                            </div>
                            {sp.save && (
                                <div className="md:col-span-1">
                                    <strong className="text-purple-950 uppercase text-[8px] block">
                                        Saving Throw & SR:
                                    </strong>
                                    <span className="font-sans text-[10.5px] text-red-900 font-extrabold leading-tight block">
                                        {sp.save}
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* MECHANICAL DESCRIPTION BODY */}
                        <div className="text-xs font-serif leading-relaxed text-neutral-800 whitespace-pre-line pl-1.5 border-l-2 border-purple-300">
                            {sp.text}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
