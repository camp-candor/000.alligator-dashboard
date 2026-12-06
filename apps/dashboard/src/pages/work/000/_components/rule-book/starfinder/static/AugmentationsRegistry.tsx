import React from 'react'
import {
    Dna,
    Cpu,
    Bookmark,
    Shield,
    Activity,
    Zap,
    Sparkles,
} from 'lucide-react'

// Table 7-19: Cybernetics from Image 3
const CYBERNETICS_LIST = [
    {
        name: 'Hideaway limb, standard',
        level: 1,
        price: 150,
        system: 'Arm or leg',
    },
    {
        name: 'Prosthetic limb, standard',
        level: 1,
        price: 100,
        system: 'Arm and hand, or leg and foot',
    },
    { name: 'Respiration compounder', level: 1, price: 250, system: 'Lungs' },
    { name: 'Vocal modulator', level: 1, price: 125, system: 'Throat' },
    { name: 'Datajack, standard', level: 2, price: 625, system: 'Brain' },
    {
        name: 'Darkvision capacitors, standard',
        level: 3,
        price: 1750,
        system: 'Eyes',
    },
    {
        name: 'Prosthetic limb, storage',
        level: 3,
        price: 1450,
        system: 'Arm and hand, or leg and foot',
    },
    { name: 'Retinal reflectors', level: 3, price: 1350, system: 'Eyes' },
    {
        name: 'Speed suspension, minimal',
        level: 4,
        price: 1900,
        system: 'All legs',
    },
    { name: 'Datajack, high-density', level: 5, price: 2600, system: 'Brain' },
    { name: 'Dermal plating, mk 1', level: 5, price: 3025, system: 'Skin' },
    {
        name: 'Hideaway limb, quickdraw',
        level: 5,
        price: 3050,
        system: 'Arm or leg',
    },
    {
        name: 'Wide-spectrum ocular implant',
        level: 5,
        price: 2825,
        system: 'Eyes',
    },
    { name: 'Cardiac accelerator', level: 6, price: 3850, system: 'Heart' },
    { name: 'Dermal plating, mk 2', level: 7, price: 6950, system: 'Skin' },
    {
        name: 'Darkvision capacitors, advanced',
        level: 8,
        price: 9000,
        system: 'Eyes',
    },
    { name: 'Datajack, accelerated', level: 8, price: 8525, system: 'Brain' },
    {
        name: 'Speed suspension, standard',
        level: 8,
        price: 8800,
        system: 'All legs',
    },
    { name: 'Dermal plating, mk 3', level: 9, price: 17975, system: 'Skin' },
    {
        name: 'Cybernetic arm, single',
        level: 11,
        price: 24750,
        system: 'Spinal column',
    },
    { name: 'Dermal plating, mk 4', level: 12, price: 48850, system: 'Skin' },
    {
        name: 'Speed suspension, complete',
        level: 12,
        price: 32900,
        system: 'All legs',
    },
    {
        name: 'Darkvision capacitors, long-range',
        level: 13,
        price: 48950,
        system: 'Eyes',
    },
    {
        name: 'Cybernetic arm, dual',
        level: 14,
        price: 70150,
        system: 'Spinal column',
    },
    { name: 'Dermal plating, mk 5', level: 14, price: 105000, system: 'Skin' },
    { name: 'Polyhand', level: 14, price: 71000, system: 'Hand' },
    { name: 'Dermal plating, mk 6', level: 16, price: 163500, system: 'Skin' },
    { name: 'Dermal plating, mk 7', level: 19, price: 542000, system: 'Skin' },
]

// Table 7-20: Biotech from Image 5
const BIOTECH_LIST = [
    { name: 'Gill sheath', level: 1, price: 95, system: 'Lungs' },
    { name: 'Dragon gland, wyrmling', level: 2, price: 755, system: 'Throat' },
    { name: 'Venom spur', level: 2, price: 625, system: 'Hand' },
    { name: 'Wildwise', level: 2, price: 500, system: 'Throat' },
    { name: 'Adaptive biochains', level: 3, price: 'Varies', system: 'Varies' },
    { name: 'Climbing suckers', level: 3, price: 1200, system: 'All feet' },
    { name: 'Tympanal cluster', level: 4, price: 2150, system: 'Ears' },
    { name: 'Skin of the chameleon', level: 6, price: 4050, system: 'Skin' },
    {
        name: 'Dragon gland, standard',
        level: 10,
        price: 19125,
        system: 'Throat',
    },
    { name: 'Dragon gland, wyrm', level: 16, price: 181500, system: 'Throat' },
]

// Table 7-21: Personal Upgrades from Image 6
const PERSONAL_UPGRADES = [
    { model: 'Mk 1', level: 3, price: 1400, ability: '+2' },
    { model: 'Mk 2', level: 7, price: 6500, ability: '+4' },
    { model: 'Mk 3', level: 14, price: 75000, ability: '+6' },
]

export default function AugmentationsRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* SECTION HEADER */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-purple-700 text-[10px] font-mono font-black tracking-widest uppercase block">
                        BIOCYBERNETICS LABS // CORE DIRECTIVE
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        AUGMENTATIONS & BIOSYSTEMS
                    </h3>
                </div>
                <div className="bg-purple-100 border border-purple-600 px-3 py-1 text-purple-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 208 - 212
                </div>
            </div>

            {/* CORE OPERATIONAL GUIDELINES */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                <div className="flex flex-col gap-2.5">
                    <h4 className="font-sans font-black text-xs text-purple-900 uppercase tracking-wider border-b border-black pb-1 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-purple-700" /> SYSTEM
                        ARCHITECTURE
                    </h4>
                    <p>
                        Many explorers and mercenaries modify their own bodies
                        with technological or biological gear called
                        <strong> augmentations</strong>. These are modifications
                        to your body that give you special abilities and
                        bonuses. Once installed, they become a part of your body
                        and generally can&apos;t be affected by abilities that
                        destroy or disable objects or target technological items
                        or creatures. As far as attacks and abilities are
                        concerned, a cybernetic or vat-grown arm or arm-based
                        system is no more (or less) vulnerable than your
                        original biological limb.
                    </p>
                    <p>
                        All augmentations have a system entry indicating the
                        body part into which it must be installed. You cannot
                        have more than one augmentation on the same part of your
                        body. In some cases, such as with augmentations
                        installed in limbs, you can install an augmentation into
                        a single general type of body part, such as any single
                        one of your feet or hands. In these cases, the
                        augmentation lists the acceptable body parts. You can
                        install a single augmentation on each limb of which you
                        have multiples (e.g. Kasathas can install separately on
                        each of their 4 hands).
                    </p>
                </div>

                <div className="flex flex-col gap-2.5">
                    <h4 className="font-sans font-black text-xs text-purple-900 uppercase tracking-wider border-b border-black pb-1 flex items-center gap-1.5">
                        <Dna className="w-4 h-4 text-purple-700" /> IMPLANTATION
                        & DISCARDING
                    </h4>
                    <p>
                        <strong>Implantation:</strong> Getting an augmentation
                        installed requires the services of a professional
                        cybernetic surgeon or someone with ranks in Medicine
                        equal to the level of the augmentation. A session with a
                        cybernetic surgeon usually takes 1 hour per level of the
                        augmentation. The price of such implantation procedures
                        is included in the prices listed for each augmentation.
                    </p>
                    <p>
                        <strong>Removing Augmentations:</strong> You might want
                        to have an augmentation removed, usually because you
                        want to install a different one in the same system of
                        your body. This removal usually occurs during surgery to
                        install new cybernetics. Biotech usually kills off the
                        old augmentation while it&apos;s integrating with your
                        body, allowing you to purge the dead biotech naturally.
                        Because augmentations are coded to your body, it&apos;s
                        not possible to resell an old augmentation, nor can you
                        reimplant one into a different person. The price of a
                        new augmentation includes the price and time to remove
                        the old augmentation.
                    </p>
                    <p>
                        <strong>Activation:</strong> Most augmentations work
                        continuously. Those requiring some degree of control are
                        plugged into your nervous system, and you can turn them
                        on or off as a standard action unless otherwise noted.
                    </p>
                </div>

                <div className="flex flex-col gap-2.5 bg-neutral-900 text-neutral-300 p-4 border-2 border-black rounded-xs shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <h4 className="font-sans font-black text-xs text-purple-400 uppercase tracking-widest border-b border-neutral-700 pb-1 flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-purple-400" /> COMMON
                        HOST SYSTEMS
                    </h4>
                    <p className="font-sans text-[11px] leading-snug">
                        Most augmentations require installation into one of the
                        following body systems:
                    </p>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[10px] text-purple-200 mt-1 uppercase">
                        <span>* Arm (or all arms)</span>
                        <span>* Brain</span>
                        <span>* Ears</span>
                        <span>* Eyes</span>
                        <span>* Hand (or all hands)</span>
                        <span>* Heart</span>
                        <span>* Leg (or all legs)</span>
                        <span>* Lungs</span>
                        <span>* Spinal Column</span>
                        <span>* Skin</span>
                        <span>* Throat</span>
                        <span>* Foot (or all feet)</span>
                    </div>
                    <div className="border-t border-neutral-700 pt-2.5 mt-2 font-serif text-[11px] text-neutral-400 leading-relaxed">
                        <strong>Limb-Based Limits:</strong> If an augmentation
                        requires multiple limbs for installation (such as
                        climbing suckers requiring all feet or speed suspension
                        requiring all legs), the augmentation&apos;s system
                        entry indicates that requirement. Limb-based upgrades
                        replace the physical limb or augment an existing limb.
                    </div>
                </div>
            </div>

            {/* SECTION 1: CYBERNETICS DETAILS && MASTER REGISTER */}
            <div className="border-2 border-black p-4 bg-purple-50/20 rounded-xs flex flex-col gap-4">
                <h4 className="font-mono text-xs font-black text-purple-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-800" /> CYBERNETIC
                    INTEGRATION REGISTER
                </h4>
                <p className="font-serif text-xs text-neutral-700 leading-relaxed max-w-5xl">
                    Cybernetic augmentations use machines and circuitry
                    integrated with the flesh and bone of the recipient. In most
                    cases, cybernetics must be installed into the body by a
                    trained surgeon--a process that takes 1 hour per level of
                    the augmentation and the price of which is covered in the
                    price of the cybernetic. Cybernetics are more than just
                    machine implants: they are complex meldings of technology
                    and the living host&apos;s own organs. This allows them to
                    be hardened against assaults that affect other technologies
                    in ways robots and other entirely technological creatures
                    cannot. Cybernetics are not subject to any effect or attack
                    that targets technology unless it specifies that it affects
                    cybernetics.
                </p>

                {/* TABLE 7-19 */}
                <div className="border-2 border-black bg-white rounded-xs mt-1">
                    <div className="bg-purple-900 text-white font-mono text-[11px] font-black uppercase p-2 border-b-2 border-black flex justify-between items-center">
                        <span>TABLE 7-19: CYBERNETICS DATABASE</span>
                        <span>LEVELS 1 - 19</span>
                    </div>
                    <table className="w-full text-left font-sans text-xs border-collapse">
                        <thead>
                            <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-bold uppercase text-slate-700 text-left">
                                <th className="p-2 border-r border-black/10">
                                    Augmentation Name
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Level
                                </th>
                                <th className="p-2 border-r border-black/10 text-center">
                                    Price (Credits)
                                </th>
                                <th className="p-2">System Slot Required</th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11.5px] divide-y divide-black/10">
                            {CYBERNETICS_LIST.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                    <td className="p-1.5 p-l-3 border-r border-black/10 font-sans font-bold text-[12px]">
                                        {item.name}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-neutral-700">
                                        {item.level}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 text-center font-bold text-purple-950">
                                        {item.price.toLocaleString()}
                                    </td>
                                    <td className="p-1.5 font-sans text-neutral-600 text-[11px]">
                                        {item.system}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* INDIVIDUAL CYBERNETICS DETAILED SPECIFICATIONS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                    {/* Cardiac Accelerator */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>CARDIAC ACCELERATOR</span>
                            <span>SLOT: HEART</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>Price: 3,850 C // Level 6:</strong> Plugs
                            directly into your heart and can be triggered to
                            overclock performance of your heart and circulatory
                            system. When you run, charge, or take a move action
                            to move, spend 1 Resolve Point to increase speed by
                            20 feet (as an enhancement bonus) for that action.
                            Alternatively, spend 1 Resolve Point as a reaction
                            to gain a +1 enhancement bonus to a Reflex saving
                            throw.
                        </p>
                    </div>

                    {/* Cybernetic Arm */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>CYBERNETIC ARM</span>
                            <span>SLOT: SPINAL COLUMN</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Single (Lvl 11, 24,750 C) // Dual (Lvl 14,
                                70,150 C):
                            </strong>{' '}
                            Fuses to spinal column, exoskeleton, or equivalent
                            structure. Dual cybernetic arms consist of a pair of
                            arms, one on each side. Acts as a full arm and lets
                            you hold extra hands&apos; worth of equipment. Does
                            not increase attacks in combat. Requires Strength
                            score of 12 for Single, 14 for Dual arms to use
                            effectively.
                        </p>
                    </div>

                    {/* Darkvision Capacitors */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>DARKVISION CAPACITORS</span>
                            <span>SLOT: EYES</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Standard (Lvl 3, 1,750 C) // Adv (Lvl 8, 9,000
                                C) // Long (Lvl 13, 48,950 C):
                            </strong>{' '}
                            Replacement eyes that provide darkvision up to 60
                            feet (or 120 feet for Long-range) by sending out
                            low-powered ultraviolet lasers. Advanced and
                            Long-range models also incorporate benefits of
                            wide-spectrum ocular implants. Lasers can be
                            detected by creatures capable of seeing ultraviolet
                            light.
                        </p>
                    </div>

                    {/* Datajack */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>DATAJACK</span>
                            <span>SLOT: BRAIN</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Standard (Lvl 2, 625 C) // High-density (Lvl 5,
                                2,600 C) // Accelerated (Lvl 8, 8,525 C):
                            </strong>{' '}
                            Includes a programmable data port letting you
                            connect to computers and digital media. Directly
                            connects to nervous system, negating display
                            interfaces. High-density gives +1 circumstance bonus
                            to Computer checks; Accelerated gives +2 bonus.
                            Standard jack has no bonus.
                        </p>
                    </div>

                    {/* Dermal Plating */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>DERMAL PLATING</span>
                            <span>SLOT: SKIN</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Mk 1 to Mk 7 (Lvl 5-19, Prices Page 209):
                            </strong>{' '}
                            Deflects physical attacks by lining your skin with
                            hardened composite plates. Grants Damage Reduction
                            (DR) matching the slot level (DR 1 to 7 based on
                            model). If you possess inherent DR, dermal plating
                            increases it by 1 (if plating DR exceeds or equals
                            inherent DR) or increases inherent by 1 if inherent
                            is lower.
                        </p>
                    </div>

                    {/* Hideaway Limb */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>HIDEAWAY LIMB</span>
                            <span>SLOT: ARM OR LEG</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Standard (Lvl 1, 150 C) // Quickdraw (Lvl 5,
                                3,050 C):
                            </strong>{' '}
                            Hidden compartment secured with passcode. Holds
                            negligible/folded light bulk. +2 Sleight of Hand to
                            conceal items in standard limb. Quickdraw hideaway
                            is integrated with a specific weapon, allowing
                            swift-action draw. Weapon mount guards KAC against
                            disarm (+2 bonus).
                        </p>
                    </div>

                    {/* Polyhand */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>POLYHAND</span>
                            <span>SLOT: HAND</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>Price: 71,000 C // Level 14:</strong>{' '}
                            Microscopic reprogrammable adamantine prisms replace
                            your hand. Reconfigures as a move action into 9
                            different programmed tools (8th-level or lower) or
                            standard species hands. Adamantine makes empty-hand
                            attacks extremely durable but polyhand cannot
                            conduct power or transmit data lines.
                        </p>
                    </div>

                    {/* Prosthetic Limb */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>PROSTHETIC LIMB</span>
                            <span>SLOT: ARM/HAND, LEG/FOOT</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Standard (Lvl 1, 100 C) // Storage (Lvl 3, 1,450
                                C):
                            </strong>{' '}
                            Fully restores functionality of a missing limb. No
                            more durable than a biological limb. Storage
                            prosthetic possesses built-in concealed hideaway
                            compartment. Can be removed voluntarily to mount new
                            cybernetics into the terminal sockets.
                        </p>
                    </div>

                    {/* Respiration Compounder */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>RESPIRATION COMPOUNDER</span>
                            <span>SLOT: LUNGS</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>Price: 250 C // Level 1:</strong> Modules
                            attach to lungs to survive longer in
                            hazardous/airless areas. Doubles effective
                            Constitution score for determining breath-holding
                            durations. +4 bonus to Constitution checks to avoid
                            suffocation. Filters air, providing a +2 bonus to
                            saving throws against inhaled poisons or airborne
                            toxins.
                        </p>
                    </div>

                    {/* Retinal Reflectors */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>RETINAL REFLECTORS</span>
                            <span>SLOT: EYES</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>Price: 1,350 C // Level 3:</strong>{' '}
                            Reflective sheeting implanted behind the retina.
                            Grants low-light vision, allowing the user to see in
                            dim light without penalties, and provides a +1
                            enhancement bonus to vision-based Perception checks.
                            Fits discreetly in the outer eye sphere.
                        </p>
                    </div>

                    {/* Speed Suspension */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>SPEED SUSPENSION</span>
                            <span>SLOT: ALL LEGS</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>
                                Minimal (1,900 C) // Standard (8,800 C) //
                                Complete (32,900 C):
                            </strong>{' '}
                            Replaces leg joints and tendons with high-speed
                            synthetic equivalents. Minimal model increases speed
                            by 10 ft, Standard model by 20 ft, and Complete
                            model by 30 ft. Speeds from suspensions constitute
                            enhancement bonuses.
                        </p>
                    </div>

                    {/* Vocal Modulator */}
                    <div className="p-3 bg-white border border-purple-200 rounded-xs flex flex-col gap-1.5">
                        <h5 className="font-mono text-[10px] font-black uppercase text-purple-900 flex justify-between pb-1 border-b border-neutral-100">
                            <span>VOCAL MODULATOR</span>
                            <span>SLOT: THROAT</span>
                        </h5>
                        <p className="font-serif text-[11px] text-neutral-700 leading-relaxed">
                            <strong>Price: 125 C // Level 1:</strong> Miniature
                            actuators reshape the vocal tract and voice box,
                            with hyper-resonant chambers. Change pitch, timbre,
                            tone, and accent at will. Pronounce unearthly alien
                            languages flawlessly. Grants +2 circumstance bonus
                            to Disguise checks if vocal matching is used.
                        </p>
                    </div>
                </div>
            </div>

            {/* SECTION 2: BIOTECH DETAILS && DATABASE */}
            <div className="border-2 border-black p-4 bg-emerald-50/20 rounded-xs flex flex-col gap-4">
                <h4 className="font-mono text-xs font-black text-emerald-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-2">
                    <Dna className="w-4 h-4 text-emerald-800" /> BIOTECH
                    RECOGNITION REGISTRY
                </h4>
                <p className="font-serif text-xs text-neutral-700 leading-relaxed max-w-5xl">
                    Biotech items are modifications to your DNA combined with
                    biological implants that integrate into your physiology.
                    Biotech mostly operates by the same rules as cybernetics and
                    uses the same body system slot limitations. Instead of steel
                    and wires, biotech consists of cloned tissue, organs, and
                    genetically engineered symbiotic cells.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Table 7-20 (5 cols) */}
                    <div className="lg:col-span-5 border-2 border-black bg-white rounded-xs">
                        <div className="bg-emerald-800 text-white font-mono text-[11px] font-black uppercase p-2 border-b-2 border-black flex justify-between items-center">
                            <span>TABLE 7-20: BIOTECH</span>
                            <span>LEVELS 1 - 16</span>
                        </div>
                        <table className="w-full text-left font-sans text-xs border-collapse">
                            <thead>
                                <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-bold uppercase text-slate-700 text-left">
                                    <th className="p-2 border-r border-black/10">
                                        Biotech Modifier
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-center">
                                        Lvl
                                    </th>
                                    <th className="p-2 border-r border-black/10 text-center">
                                        Price
                                    </th>
                                    <th className="p-2">System Slot</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11.5px] divide-y divide-black/10">
                                {BIOTECH_LIST.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-slate-50">
                                        <td className="p-1.5 border-r border-black/10 font-sans font-bold text-[12px]">
                                            {item.name}
                                        </td>
                                        <td className="p-1.5 border-r border-black/10 text-center font-bold">
                                            {item.level}
                                        </td>
                                        <td className="p-1.5 border-r border-black/10 text-center text-emerald-950 font-bold">
                                            {typeof item.price === 'number'
                                                ? item.price.toLocaleString()
                                                : item.price}
                                        </td>
                                        <td className="p-1.5 font-sans text-neutral-600 text-[11px]">
                                            {item.system}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Biotech Descriptions (7 cols) */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-serif text-neutral-700">
                        {/* Gill Sheath */}
                        <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                            <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1">
                                GILL SHEATH // 95 C // LVL 1 // LUNGS
                            </strong>
                            Oxygen-filtering biological nodules coat your lungs.
                            Breathing seawater draws oxygen and expels normal
                            carbon dioxide back into the aquatic environment.
                            Breathe underwater or in the air natively.
                        </div>

                        {/* Dragon Gland */}
                        <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                            <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1">
                                DRAGON GLAND // VARIES // THROAT
                            </strong>
                            Implant an arcanicus gland modified for breath
                            weapons. Trigger as standard action to expel a
                            15-foot cone blast of acid, cold, electricity, or
                            fire (damage based on age: 3d6, 9d6, or 18d6).
                            Recharges on a 10-minute rest or 1 Resolve Point. DC
                            = 10 + 1/2 level + CON mod (Reflex half).
                        </div>

                        {/* Climbing Suckers */}
                        <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                            <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1">
                                CLIMBING SUCKERS // 1200 C // LVL 3 // FEET
                            </strong>
                            Cover soles of your feet in biological, open-closing
                            fleshy suckers. Grants a climb speed of 20 feet.
                            Climb upside down or traverse dry vertical surfaces
                            without Athletics skill checks (subject to armor
                            restrictions).
                        </div>

                        {/* Skin of Chameleon */}
                        <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                            <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1">
                                SKIN OF THE CHAMELEON // 4050 C // LVL 6 // SKIN
                            </strong>
                            Genetically modifies pigment cells in skin to
                            replicate nearby environmental surfaces or lighting
                            conditions. Grants a +3 circumstance bonus to
                            Stealth checks. Requires wearing light armor or less
                            with custom clothing.
                        </div>

                        {/* Venom Spur */}
                        <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                            <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1">
                                VENOM SPUR // 625 C // LVL 2 // HAND
                            </strong>
                            Retractable stinger and venom sac in hand. Swift
                            action to extend stinger if empty-handed. Accords
                            1d6 piercing damage and injects venom. DC = 10 + 1/2
                            lvl + CON mod. High poison damage: fails deal
                            secondary 2d6 damage.
                        </div>

                        {/* Wildwise */}
                        <div className="p-3 bg-white border border-emerald-200 rounded-sm">
                            <strong className="font-sans font-black text-emerald-900 block text-[9.5px] uppercase border-b border-emerald-100 pb-0.5 mb-1">
                                WILDWISE // 500 C // LVL 2 // THROAT
                            </strong>
                            Genetically engineered purple fungus attaches to
                            vocal cords and cerebral cortex. Speak and
                            comprehend simple primal alerts (&quot;danger&quot;,
                            &quot;danger&quot;, &quot;food&quot;, &quot;that
                            way&quot;) in general communication with animals or
                            magical beasts (Intelligence 1/2).
                        </div>

                        {/* Adaptive Biochains */}
                        <div className="p-3 bg-white border border-emerald-250 rounded-sm col-span-1 md:col-span-2">
                            <strong className="font-sans font-black text-emerald-950 block text-[9.5px] uppercase border-b border-emerald-150 pb-0.5 mb-1">
                                ADAPTIVE BIOCHAINS // VARIES // LEVEL 3 //
                                SYSTEM VARIES
                            </strong>
                            Enables duplication of any standard cybernetics with
                            biotech equivalents using microscopic biosealing
                            cells. Replaces cybernetics with organic
                            bio-replacements, avoiding cybernetic vulnerability.
                            Increments base price of the augmented system by 10%
                            for the biological adaptation layer.
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 3: PERSONAL UPGRADES */}
            <div className="border-2 border-black p-4 bg-amber-50/25 rounded-xs flex flex-col gap-4">
                <div className="border-b-2 border-amber-250 pb-2 flex justify-between items-baseline">
                    <h4 className="font-mono text-xs font-black text-amber-950 uppercase tracking-widest flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-700" /> PERSONAL
                        UPGRADES & SYNAPTIC STRUCTURES
                    </h4>
                    <span className="text-amber-800 font-mono text-[10px] font-bold">
                        PAGE 212
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs text-neutral-800 leading-relaxed font-serif">
                    {/* Rules Details */}
                    <div className="lg:col-span-7 flex flex-col gap-2.5">
                        <p>
                            Personal upgrades are a special class of
                            augmentation that do not follow the normal
                            system-limitation rules. Instead, these are broad
                            upgrades that make changes across your entire body,
                            while still allowing for outer augmentations. Put
                            more simply, buying a personal upgrade is the
                            easiest way to increase your ability scores.
                        </p>
                        <p>
                            You can gain a total of{' '}
                            <strong>three personal upgrades</strong>, regardless
                            of the source, and each must be a different model
                            number (e.g., Mk 1, Mk Model 2, and Mk 3). A Mk 1
                            personal upgrade grants you
                            <strong> +2 points</strong> to a single ability
                            score, a Mk 2 grants you <strong>+4 points</strong>,
                            and a Mk 3 grants you <strong>+6 points</strong>.
                            You can boost an existing personal upgrade by paying
                            the difference in price between the current model
                            and the next higher model.
                        </p>
                        <div className="p-3 bg-amber-100/40 border border-amber-300 rounded-xs text-[11px] leading-relaxed mt-1">
                            <strong className="font-sans font-bold text-amber-950 block mb-0.5">
                                SYNAPTIC EVOLUTION COST SCHEDULE:
                            </strong>
                            When installing multiple upgrades, each must affect
                            a separate ability score unless upgrading a lower
                            model (e.g., upgrading a Strength Mk 1 to Mk 2). The
                            price lists include professional clinical fees.
                        </div>
                    </div>

                    {/* Table 7-21 and Examples */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        <div className="border border-black bg-white rounded-xs">
                            <div className="bg-amber-800 text-white font-mono text-[10px] font-black p-1.5 border-b border-black uppercase text-center">
                                TABLE 7-21: PERSONAL UPGRADES
                            </div>
                            <table className="w-full text-center text-[11px] font-sans">
                                <thead>
                                    <tr className="bg-amber-50 font-mono text-[9px] font-black uppercase text-amber-900 border-b border-black">
                                        <th className="p-2 border-r border-black/10">
                                            Model
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Lvl Req
                                        </th>
                                        <th className="p-2 border-r border-black/10">
                                            Price (Credits)
                                        </th>
                                        <th className="p-2">
                                            Ability Modifier
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="font-mono divide-y divide-black/10">
                                    {PERSONAL_UPGRADES.map((up, i) => (
                                        <tr
                                            key={i}
                                            className="hover:bg-amber-50/50">
                                            <td className="p-2 border-r border-black/10 font-black">
                                                {up.model}
                                            </td>
                                            <td className="p-2 border-r border-black/10">
                                                {up.level}
                                            </td>
                                            <td className="p-2 border-r border-black/10 font-bold">
                                                {up.price.toLocaleString()}
                                            </td>
                                            <td className="p-2 font-bold text-amber-900">
                                                {up.ability}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Example types */}
                        <div className="flex flex-col gap-1.5 font-serif text-[11px] leading-tight text-neutral-700">
                            <p>
                                <strong className="font-sans font-bold text-[#b45309] uppercase block text-[9.5px]">
                                    * ABILITY CRYSTAL (MAGIC):
                                </strong>
                                Formed of mystical connections to memories.
                                Communing for 1 hour expends the crystal forever
                                to gain points.
                            </p>
                            <p>
                                <strong className="font-sans font-bold text-slate-800 uppercase block text-[9.5px]">
                                    * SYNAPTIC ACCELERATORS (TECH):
                                </strong>
                                Supercharge synaptic brain networks. Takes 1
                                hour to install neural implants. Permanent
                                ability boost.
                            </p>
                            <p>
                                <strong className="font-sans font-bold text-purple-800 uppercase block text-[9.5px]">
                                    * SYNERGIZING SYMBIOTE (HYBRID):
                                </strong>
                                Genetically cloned organisms attach and
                                symbiotically maximize biological host output
                                permanently.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
