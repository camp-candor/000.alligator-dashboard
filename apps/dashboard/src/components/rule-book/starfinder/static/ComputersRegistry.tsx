import React from 'react'
import {
    Database,
    Cpu,
    Terminal,
    ShieldAlert,
    Zap,
    Lock,
    Compass,
    FileCode,
} from 'lucide-react'

// Table 7-22: Computer Tiers
const COMPUTER_TIERS = [
    { tier: 1, price: 50, level: 1, bulk: 'L' },
    { tier: 2, price: 250, level: 2, bulk: 'L' },
    { tier: 3, price: 1250, level: 4, bulk: 'L' },
    { tier: 4, price: 6250, level: 6, bulk: '1' },
    { tier: 5, price: 31250, level: 8, bulk: '1' },
    { tier: 6, price: 156250, level: 10, bulk: '1' },
    { tier: 7, price: 781250, level: 12, bulk: '2' },
    { tier: 8, price: 3906250, level: 14, bulk: '2' },
    { tier: 9, price: 19531250, level: 16, bulk: '3' },
    { tier: 10, price: 97656250, level: 18, bulk: '4' },
]

// Table 7-23 Module, Upgrade, and Countermeasure Pricing Summary
const PRICING_RULES = [
    {
        group: 'Modules',
        item: 'Control module (no allied system)',
        price: 'Tier x 10%',
    },
    {
        group: 'Modules',
        item: 'Control module (allied system)',
        price: 'Tier x 20%',
    },
    {
        group: 'Modules',
        item: 'Secure data (per data set)',
        price: 'Tier / 2 x 10% (min 10 C)',
    },
    {
        group: 'Modules',
        item: 'Spell chips',
        price: 'Spell Level x Spell Level x 110% (+ chip base)',
    },
    { group: 'Upgrades', item: 'Artificial personality', price: 'Tier x 10%' },
    { group: 'Upgrades', item: 'Hardened', price: 'Tier x 50% (min 50 C)' },
    {
        group: 'Upgrades',
        item: 'Miniaturization',
        price: 'Tier / 2 x 10% (min 10 C)',
    },
    {
        group: 'Upgrades',
        item: 'Range upgrade',
        price: 'Tier / 2 x 10% (min 10 C)',
    },
    {
        group: 'Upgrades',
        item: 'Security (per upgrade, max 3)',
        price: 'Tier x 20%',
    },
    {
        group: 'Upgrades',
        item: 'Self-charging',
        price: 'Tier / 2 x 10% (min 5 C)',
    },
    { group: 'Countermeasures', item: 'Alarm', price: '10 Credits' },
    { group: 'Countermeasures', item: 'Fake shell', price: 'Tier x 20%' },
    { group: 'Countermeasures', item: 'Feedback', price: 'Tier x 20%' },
    {
        group: 'Countermeasures',
        item: 'Firewall (per entry port, max 5)',
        price: 'Tier x 20%',
    },
    { group: 'Countermeasures', item: 'Lockout', price: '100 Credits' },
    {
        group: 'Countermeasures',
        item: 'Shock grid',
        price: 'See Table 7-25 (based on Shock Grid Tier)',
    },
    { group: 'Countermeasures', item: 'Wipe', price: 'Tier x 10%' },
]

// Table 7-25: Shock Grids
const SHOCK_GRIDS = [
    { tier: 1, damage: '1d6 E', dc: 11, price: 250 },
    { tier: 2, damage: '2d6 E', dc: 12, price: 1000 },
    { tier: 3, damage: '3d6 E', dc: 13, price: 2000 },
    { tier: 4, damage: '4d6 E', dc: 14, price: 4000 },
    { tier: 5, damage: '6d6 E', dc: 15, price: 8000 },
    { tier: 6, damage: '8d6 E', dc: 16, price: 16000 },
    { tier: 7, damage: '10d6 E', dc: 17, price: 32000 },
    { tier: 8, damage: '12d6 E', dc: 18, price: 64000 },
    { tier: 9, damage: '15d6 E', dc: 19, price: 128000 },
    { tier: 10, damage: '20d6 E', dc: 20, price: 256000 },
]

export default function ComputersRegistry() {
    return (
        <div className="border-4 border-double border-black p-4 sm:p-6 bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-6 text-black mt-8">
            {/* HEADER SECTION */}
            <div className="border-b-4 border-black pb-4 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                    <span className="text-[#0369a1] text-[10px] font-mono font-black tracking-widest uppercase block">
                        DATACOMM NETWORKS ROUTING // SYSTEM REGISTER
                    </span>
                    <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                        COMPUTERS, MODULES & SECURITY
                    </h3>
                </div>
                <div className="bg-sky-50 border border-sky-600 px-3 py-1 text-sky-700 shrink-0 font-mono text-sm font-black shadow-sm">
                    PAGES 213 - 217
                </div>
            </div>

            {/* COMPUTERS OPERATIVE THEORY (SLIDE 7) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-serif text-xs md:text-[13px] leading-relaxed text-neutral-800">
                <div className="lg:col-span-8 flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-sky-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-1.5">
                        <Terminal className="w-4 h-4 text-sky-700" /> SYSTEM
                        BASICS & ARCHITECTURE
                    </h4>
                    <p>
                        Computers are an integral part of everyday life in the
                        galaxy. They control starships, doors, locks, lighting
                        grids, weapon facilities, and security nets. Computers
                        can be accessed locally by plugging in physical data
                        cables or using wireless connections. In addition to
                        commercial networks, most facilities rely on secure
                        local servers.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-1.5">
                        <div className="p-3 bg-neutral-50 border border-neutral-300 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-sky-950 uppercase block mb-1">
                                TIERS & HACKING
                            </strong>
                            A computer&apos;s overall processing capability and
                            security are defined by its <strong>Tier</strong>{' '}
                            (ranging 1 to 10). The DC to hack a computer is
                            equal to <strong>13 + 4 x Tier</strong>. Higher
                            tiers represent networks of planetary or
                            interstellar scales with redundant optical
                            processors.
                        </div>
                        <div className="p-3 bg-neutral-50 border border-neutral-300 rounded-sm">
                            <strong className="font-sans text-[11px] font-bold text-sky-950 uppercase block mb-1">
                                ACCESS & AUTHORIZATION
                            </strong>
                            Legitimate users access computers through customized
                            user interfaces (visual displays, synaptic implants,
                            or physical control dials). Access is restricted via
                            passwords, biological scans, or cryptographic keys.
                            Gaining **Root Access** allows a user full control
                            over all modules and basic operations, bypassing
                            countermeasures.
                        </div>
                    </div>
                    <p className="mt-1">
                        <strong>Secured Computers:</strong> A computer that is
                        completely isolated from outside networks cannot be
                        targeted by wireless hacking attempts unless a hacker is
                        within 100 feet of its physical system terminal or uses
                        a dedicated physical data connection plugged directly
                        into its data port using a datajack or comparable
                        interface.
                    </p>
                </div>

                {/* TABLE 7-22 (4 cols) */}
                <div className="lg:col-span-4 border-2 border-black bg-white rounded-xs self-start">
                    <div className="bg-sky-900 text-white font-mono text-[10px] font-black uppercase p-2 border-b-2 border-black flex justify-between items-center">
                        <span>TABLE 7-22: COMPUTER TIERS</span>
                    </div>
                    <table className="w-full text-center font-sans text-xs border-collapse">
                        <thead>
                            <tr className="bg-sky-50 border-b border-black font-mono text-[9px] font-black uppercase text-sky-900 text-center">
                                <th className="p-1.5 border-r border-black/15">
                                    TIER
                                </th>
                                <th className="p-1.5 border-r border-black/15">
                                    PRICE (CR)
                                </th>
                                <th className="p-1.5 border-r border-black/15">
                                    MIN. LVL
                                </th>
                                <th className="p-1.5">BULK</th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-black/10">
                            {COMPUTER_TIERS.map((tier, idx) => (
                                <tr key={idx} className="hover:bg-sky-50/50">
                                    <td className="p-1 border-r border-black/15 font-black text-sky-950">
                                        TIER {tier.tier}
                                    </td>
                                    <td className="p-1 border-r border-black/15 font-bold">
                                        {tier.price.toLocaleString()} C
                                    </td>
                                    <td className="p-1 border-r border-black/15">
                                        {tier.level}
                                    </td>
                                    <td className="p-1 font-bold">
                                        {tier.bulk}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* SECTION 2: MODULE AND COUNTERMEASURE PRICING */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
                {/* Left: Table 7-23 (7 cols) */}
                <div className="lg:col-span-7 border-2 border-black bg-white rounded-xs">
                    <div className="bg-neutral-900 text-white font-mono text-xs font-black uppercase p-3 border-b-2 border-black flex justify-between items-center">
                        <span>TABLE 7-23: COMPONENT PRICING MATRIX</span>
                        <span className="text-neutral-400">PAG. 215</span>
                    </div>
                    <table className="w-full text-left font-sans text-[11px] border-collapse">
                        <thead>
                            <tr className="bg-slate-100 border-b border-black font-mono text-[9px] font-black uppercase text-slate-700">
                                <th className="p-2 border-r border-black/10">
                                    Category
                                </th>
                                <th className="p-2 border-r border-black/10">
                                    Item Description
                                </th>
                                <th className="p-2 text-right pr-4">
                                    Base Formula / Price
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-[11px] divide-y divide-neutral-200">
                            {PRICING_RULES.map((rule, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                    <td className="p-1.5 border-r border-black/10 text-[9.5px] text-neutral-500 font-bold uppercase">
                                        {rule.group}
                                    </td>
                                    <td className="p-1.5 border-r border-black/10 font-sans font-bold text-neutral-800">
                                        {rule.item}
                                    </td>
                                    <td className="p-1.5 text-right font-black pr-4 text-sky-950">
                                        {rule.price}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Right: Modules & Upgrades Descriptions (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-3">
                    <h4 className="font-sans font-black text-xs text-sky-950 uppercase tracking-widest border-b border-black pb-1 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-sky-700" /> MODULE &
                        UPGRADE SPECIFICATIONS
                    </h4>

                    <div className="flex flex-col gap-3 font-serif text-xs text-neutral-700 leading-relaxed overflow-hidden">
                        <div className="p-3 bg-indigo-50/40 border border-indigo-200 rounded-sm">
                            <strong className="font-sans font-black text-indigo-950 block text-[9px] uppercase border-b border-indigo-150 pb-0.5 mb-1">
                                * CONTROL MODULES
                            </strong>
                            Links your computer to other allied systems or
                            machinery (e.g. locks, heavy gun turrets, camera
                            scopes). If the computer controls an allied system
                            without local relays, it demands a control module.
                        </div>

                        <div className="p-3 bg-indigo-50/40 border border-indigo-200 rounded-sm">
                            <strong className="font-sans font-black text-indigo-950 block text-[9px] uppercase border-b border-indigo-150 pb-0.5 mb-1">
                                * SECURE DATA MODULES
                            </strong>
                            Locks files in a private, encrypted block. Hackers
                            must target individual secure data blocks; hacking
                            the general computer does not expose protected
                            records in these private partitions.
                        </div>

                        <div className="p-3 bg-indigo-50/40 border border-indigo-200 rounded-sm">
                            <strong className="font-sans font-black text-indigo-950 block text-[9px] uppercase border-b border-indigo-150 pb-0.5 mb-1">
                                * SPELL CHIPS
                            </strong>
                            Crystalline chips engraved with magic sigils. Allows
                            a computer to execute spell actions directly. The
                            spell level cannot exceed the computer&apos;s Tier.
                            Uses standard action activations.
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-0.5">
                            <div className="text-[11px] leading-tight">
                                <strong className="font-sans text-[9px] font-black text-neutral-900 uppercase block">
                                    * HARDENED
                                </strong>
                                Defends against EMPs, intense radiation,
                                magnetic static, and power surges. Increases
                                hacking save bonuses.
                            </div>
                            <div className="text-[11px] leading-tight">
                                <strong className="font-sans text-[9px] font-black text-neutral-900 uppercase block">
                                    * MINIATURIZATION
                                </strong>
                                Decreases physical computer size. Drops massive
                                computer weights by half, converting Bulk to
                                Light.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 3: COUNTERMEASURES & SHOCK GRID REGISTRY */}
            <div className="border-2 border-black p-4 bg-red-50/20 rounded-xs flex flex-col gap-4 mt-1">
                <h4 className="font-mono text-xs font-black text-red-950 uppercase tracking-widest border-b border-black pb-1.5 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-700" />{' '}
                    COUNTERMEASURES & SHOCK DEFENSES (PAGES 216 - 217)
                </h4>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs text-neutral-800 leading-relaxed font-serif">
                    {/* Rules and List */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 font-serif text-neutral-700 text-xs">
                        <div className="flex flex-col gap-1">
                            <strong className="font-sans font-black uppercase text-[9.5px] text-red-900 inline-flex items-center gap-1 border-b border-red-150 pb-0.5">
                                <span>[ ALARM ]</span>
                            </strong>
                            <p className="text-[11px] leading-snug text-neutral-600">
                                Sounds a blaring klaxon or quietly beams a
                                secure notification signal to the host owner
                                when a hacking attempt fails.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <strong className="font-sans font-black uppercase text-[9.5px] text-red-900 inline-flex items-center gap-1 border-b border-red-150 pb-0.5">
                                <span>[ FAKE SHELL ]</span>
                            </strong>
                            <p className="text-[11px] leading-snug text-neutral-600">
                                Presents a dummy directory on a failed hack.
                                Makes the hacker believe they have gained full
                                access while they harvest false files.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <strong className="font-sans font-black uppercase text-[9.5px] text-red-900 inline-flex items-center gap-1 border-b border-red-150 pb-0.5">
                                <span>[ FEEDBACK ]</span>
                            </strong>
                            <p className="text-[11px] leading-snug text-neutral-600">
                                Floods the hack-connection with high-frequency
                                telemetry. Scrambles the hacker&apos;s
                                connection tools and inflicts a -2 penalty to
                                future computer checks.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <strong className="font-sans font-black uppercase text-[9.5px] text-red-900 inline-flex items-center gap-1 border-b border-red-150 pb-0.5">
                                <span>[ FIREWALL ]</span>
                            </strong>
                            <p className="text-[11px] leading-snug text-neutral-600">
                                Adds a defensive partition. Increases hacking DC
                                by +5 specifically for any user bypassing
                                sub-directories (max 5 gates).
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <strong className="font-sans font-black uppercase text-[9.5px] text-red-900 inline-flex items-center gap-1 border-b border-red-150 pb-0.5">
                                <span>[ LOCKOUT ]</span>
                            </strong>
                            <p className="text-[11px] leading-snug text-neutral-600">
                                Locks computer interfaces entirely for 1 to 24
                                hours on multiple failed hacking checks,
                                impeding physical access.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <strong className="font-sans font-black uppercase text-[9.5px] text-red-900 inline-flex items-center gap-1 border-b border-red-150 pb-0.5">
                                <span>[ WIPE ]</span>
                            </strong>
                            <p className="text-[11px] leading-snug text-neutral-600">
                                Instantly purges and deletes all private data
                                sets in Secure Data modules if unauthorized
                                logins occur.
                            </p>
                        </div>
                    </div>

                    {/* Table 7-25 Shock Grids (5 cols) */}
                    <div className="lg:col-span-5 border border-black bg-white rounded-xs">
                        <div className="bg-red-800 text-white font-mono text-[10px] font-black p-2 border-b border-black uppercase flex justify-between">
                            <span>TABLE 7-25: SHOCK GRID INTENSITIES</span>
                            <span>DAMAGE EXTRAPOLATION</span>
                        </div>
                        <table className="w-full text-center text-xs font-sans">
                            <thead>
                                <tr className="bg-red-50 font-mono text-[9px] font-black uppercase text-red-900 border-b border-black">
                                    <th className="p-1 px-2 border-r border-black/10">
                                        GRID TIER
                                    </th>
                                    <th className="p-1 border-r border-black/10">
                                        DAMAGE (ELECTRICAL)
                                    </th>
                                    <th className="p-1 border-r border-black/10">
                                        REFLEX DC
                                    </th>
                                    <th className="p-1">PRICE (CR)</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px] divide-y divide-black/10">
                                {SHOCK_GRIDS.map((g, idx) => (
                                    <tr
                                        key={idx}
                                        className="hover:bg-red-50/50">
                                        <td className="p-1.5 border-r border-black/10 font-bold text-red-950">
                                            GRID {g.tier}
                                        </td>
                                        <td className="p-1.5 border-r border-black/10 text-center font-bold text-neutral-800">
                                            {g.damage}
                                        </td>
                                        <td className="p-1.5 border-r border-black/10 text-center">
                                            {g.dc}
                                        </td>
                                        <td className="p-1.5 font-bold text-red-900">
                                            {g.price.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
