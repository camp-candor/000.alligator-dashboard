import React from 'react'

// Custom SVG Icons for the Artifacts feel
const SigilShield = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M10,8 L30,8 L30,22 C30,30 20,36 20,36 C20,36 10,30 10,22 Z" />
        <path
            d="M15,12 L25,12 L25,20 C25,26 20,30 20,30 C20,30 15,26 15,20 Z"
            strokeDasharray="1,1"
        />
    </svg>
)

const SigilCompass = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <circle cx="20" cy="20" r="16" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
        <polygon points="20,8 24,20 20,24 16,20" />
        <polygon points="20,32 24,20 20,16 16,20" strokeDasharray="1,1" />
    </svg>
)

const SigilLantern = () => (
    <svg
        className="w-10 h-10 text-black opacity-80"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5">
        <path d="M12,12 L28,12 L24,30 L16,30 Z" />
        <path d="M16,6 L24,6 L24,12 L16,12 Z" />
        <circle cx="20" cy="21" r="5" />
        <line x1="20" y1="16" x2="20" y2="26" />
    </svg>
)

export default function ArtifactsView() {
    const artifactsList = [
        {
            num: '01',
            name: 'THE LEAD SHIELD OF PARIS',
            description:
                'Crafted from roofing lead harvested from the Notre Dame cathedral during the reconstruction of 1845. The wearer of this heavy amulet is rendered completely invisible to all forms of remote scrying, divination, and psychic spying, including the eyes of the High Clergy.',
            creation:
                'Requires 100 hours of continuous prayer in absolute dark.',
        },
        {
            num: '02',
            name: 'THE COMPASS OF LOST SOULS',
            description:
                'An antique gold pocketwatch modified with a single copper needle. The needle does not point north; instead, it swings continuously towards the nearest human currently experiencing the deepest level of grief or emotional trauma in a five-mile radius.',
            creation: 'Must be quenched in the tears of an orphan.',
        },
        {
            num: '03',
            name: 'THE GUILLOTINE BLADE OF 1793',
            description:
                'A rusty, wedge-shaped blade salvaged from the Place de la Revolution. This terrifying item can slice through any physical or conceptual barrier--including walls of solid iron, virtual network firewalls, and mystical protective barriers.',
            creation:
                'Cannot be cleaned of the dried blood of its final victim.',
        },
        {
            num: '04',
            name: 'THE MIRROR OF UNCLEAN TRUTHS',
            description:
                'A cracked dressing mirror with a frame of petrified wood. Whoever gazes into this mirror does not see their physical reflection; instead, they see the true, inner archetype of their soul--complete with their most shameful desires and secrets.',
            creation: 'Reveals the true name of any demon looking into it.',
        },
        {
            num: '05',
            name: 'THE CLOCKWORK HEART',
            description:
                'A complex brass and copper mechanism that can replace a damaged human heart. Once implanted, the recipient is immune to poison, disease, and physical heart failure--remaining immortal as long as they wind the key in their chest every 24 hours.',
            creation: 'If they forget to wind it once, they die instantly.',
        },
        {
            num: '06',
            name: 'THE QUILL OF THE POISON PEN',
            description:
                'A dark raven feather with a silver nib. Any letter, document, or contract written with this quill is believed instantly and with absolute certainty by its recipient, regardless of how absurd, false, or dangerous the contents are.',
            creation: 'The writer slowly begins to hear voices urging suicide.',
        },
        {
            num: '07',
            name: 'THE RING OF THE FALSE KING',
            description:
                'A heavy gold ring set with a flawless black opal. The wearer of this ring gains immense political and social authority, compelling obedience from all subordinates and security guards. However, it induces extreme, crippling paranoia.',
            creation:
                'Makes the wearer believe their closest allies are assassins.',
        },
        {
            num: '08',
            name: 'THE SALT OF THE EARTH',
            description:
                'A small leather pouch of coarse, grey sea salt. When sprinkled upon soil or water, it immediately purifies it of all chemical poisons, heavy metals, and radiation--rendering it fertile. However, it causes burning agony on human skin.',
            creation:
                'Harvested from the shores of the Dead Sea during an eclipse.',
        },
        {
            num: '09',
            name: 'THE LEDGER OF COGNITIVE DEBT',
            description:
                "A leather-bound ledger that tracks every favor, contract, and debt owed to its owner. It cannot be burned, torn, or destroyed by any means. If a debtor's name is crossed out, they suffer a stroke or a sudden fatal accident.",
            creation: 'Bound in the tanned skin of a convicted swindler.',
        },
        {
            num: '10',
            name: 'THE LANTERN OF THE BLIND',
            description:
                "A heavy iron storm lantern with glass panels stained with pig's blood. When lit with fuel mixed with wormwood, its red light reveals all invisible entities, spirits, demons, and astral projections in a twenty-yard radius.",
            creation:
                'The holder is struck completely blind for one hour after use.',
        },
    ]

    return (
        <div
            id="ua-artifacts-chapter"
            className="space-y-16 mt-24 border-t-8 border-black pt-20 bg-[#FAF8F5] p-6 md:p-12 relative select-text">
            {/* ========================================================== */}
            {/* CHAPTER HEADER */}
            {/* ========================================================== */}
            <div
                id="ua-artifacts-cover"
                className="border-4 border-double border-black p-8 text-center bg-[#FCFBF8] space-y-6 select-text">
                <div className="flex justify-center space-x-6 opacity-75">
                    <SigilShield />
                    <SigilCompass />
                    <SigilLantern />
                </div>

                <div className="space-y-3 py-4">
                    <span className="font-mono text-sm font-black tracking-[0.2em] text-stone-500 uppercase block">
                        CLERICAL REPOSITORY CATALOGUE
                    </span>
                    <h1 className="font-serif text-4xl md:text-5xl font-black text-black uppercase tracking-tight leading-none">
                        SACRED ARTIFACTS
                    </h1>
                    <p className="font-mono text-[10px] uppercase text-stone-500 tracking-widest mt-2">
                        CONSECRATED OBJECTS // SOUL-INFUSED RELICS // HIGH
                        ARCHIVE INVENTORY
                    </p>
                </div>
            </div>

            {/* ========================================================== */}
            {/* EXPLANATORY ESSAY */}
            {/* ========================================================== */}
            <div
                id="ua-artifacts-intro"
                className="space-y-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-serif text-sm text-stone-900 leading-relaxed text-justify">
                    <div className="space-y-4">
                        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-black first-letter:mr-2 first-letter:font-serif first-letter:text-black">
                            An artifact is not a simple lucky charm or a minor
                            magical trinket. It is an object with a soul, an
                            item that has been suffused with the raw, volatile
                            energy of the occult underground. Artifacts are born
                            of supreme sacrifice, ritual obsession, or
                            historical moments of intense collective emotion.
                        </p>
                        <p>
                            In our files, they are tracked and guarded with
                            extreme security. Many have been lost to history,
                            while others are hoarded in the vaults of the
                            Sleepers or individual dukes who use them to tilt
                            the odds of reality in their favor.
                        </p>
                    </div>
                    <div className="space-y-4 md:border-l border-stone-300 md:pl-8">
                        <p>
                            Creating an artifact requires 100 days of absolute
                            isolation and a major sacrifice--either a body part,
                            a cherished memory, or the life of a loved one. The
                            object must be continuously worked under specific
                            astrological alignments, aligning with a target
                            archetype.
                        </p>
                        <div className="border-l-4 border-black pl-4 py-2 bg-stone-100 font-sans text-xs uppercase tracking-wider text-stone-700">
                            <strong>ACQUISITION REPORT:</strong> ARTIFACTS MUST
                            NEVER BE TRADED USING CONVENTIONAL CURRENCY. THEY
                            ONLY EXCHANGE HANDS VIA DEBT.
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================== */}
            {/* THE TEN ARTIFACTS */}
            {/* ========================================================== */}
            <div className="space-y-12 max-w-5xl mx-auto border-t border-black pt-12">
                <h2 className="font-serif text-2xl font-black text-center text-black uppercase tracking-widest border-b border-black pb-2">
                    THE ENCHANTED INVENTORY
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {artifactsList.map((art, aIdx) => (
                        <div
                            id={`artifact-card-${aIdx}`}
                            key={art.num}
                            className="border-2 border-black bg-white p-6 relative shadow-md select-text space-y-4">
                            <div className="border-b border-stone-400 pb-2">
                                <span className="font-mono text-[10px] tracking-widest text-stone-500 font-bold block">
                                    REGISTRATION POSITION: {art.num}
                                </span>
                                <h3 className="font-serif text-lg font-black tracking-tight text-black">
                                    {art.name}
                                </h3>
                            </div>

                            <p className="font-serif text-xs text-stone-800 leading-relaxed text-justify">
                                {art.description}
                            </p>

                            <div className="border-l-4 border-amber-900 pl-3 py-1 bg-amber-50 text-[11px]">
                                <strong className="font-mono text-amber-900 block uppercase">
                                    [!] ACQUISITION & CREATION COST:
                                </strong>
                                <p className="font-serif text-stone-800 leading-normal italic text-justify">
                                    {art.creation}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ========================================================== */}
            {/* PAGE FOOTER MARKER */}
            {/* ========================================================== */}
            <div className="text-center font-mono text-[9px] text-stone-400 border-t border-stone-200 pt-6">
                CLERICAL REPOSITORY CATALOGUE * SECTION NINE VERBATIM
                TRANSCRIPTION
            </div>
        </div>
    )
}
