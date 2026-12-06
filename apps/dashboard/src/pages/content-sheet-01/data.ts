export interface DossierFile {
    id: string
    unit: string
    session: string
    title: string
    japaneseTitle: string
    fileRef: string
    clearance: string
    status: 'DECRYPTED' | 'ENCRYPTED' | 'CORRUPTED'
    summary: string
    col1Number: string
    col1Italic: string
    col1Text: string
    col1TextExtra?: string
    col1Notice: string
    col2Text1: string
    col2Text2: string
    col2Image: string
    col2ImageAlt: string
    col2Text3: string
    col3Text1: string
    col3Text2: string
    col3Text3: string
    encryptionHint: string
    decryptionKey: string
}

export const dossiers: DossierFile[] = [
    {
        id: 'dual_pool_overview',
        unit: 'SYSTEM OVERVIEW',
        session: 'OBSIDIAN PROTOCOL',
        title: 'ARCHIVAL DOSSIER // THE DUAL-POOL PARADIGM',
        japaneseTitle: 'DUAL-POOL HEALTH DESIGN',
        fileRef: 'FILE_REF: POE_DESIGN_DOC_01',
        clearance: 'LEVEL 4 (SYSTEM_ARCHITECT)',
        status: 'DECRYPTED',
        summary:
            'To capture the classic fantasy feeling of exhaustion vs. permanent bodily harm, Obsidian engineered a brilliant dual-pool health system. This document outlines the technical design, structural architecture, and aesthetic outcomes of splitting life force into transient combat exhaustion and cumulative physical trauma.',
        col1Number: '1',
        col1Italic:
            "Traditional RPGs often fail to distinguish between short-term battlefield fatigue and the long-term, slow wearing down of an adventurer's physical form. Obsidian Entertainment solved this dichotomy in Pillars of Eternity by introducing two separate health pools: Endurance and Health.",
        col1Text:
            "Endurance represents a character's immediate combat stamina, willpower, and physical energy to block, dodge, and absorb blows. When hit in combat, the majority of the damage is deducted directly from this pool. If Endurance drops to zero, the character is merely knocked unconscious for the remainder of the battle.",
        col1TextExtra:
            "This ensures combat encounters remain fast-paced and risky, but prevents a single unlucky critical hit from immediately ending a character's journey without any tactical recourse.",
        col1Notice:
            'DESIGN_NOTICE:\n[ENDURANCE_BUFFER]\nIF ENDURANCE == 0 -> EFFECT: UNCONSCIOUS (TRANSIENT)\nSELF-RECOVERY TRIGGERS AUTOMATICALLY POST-COMBAT.',
        col2Text1:
            'Unlike classical systems where every single scratch takes days to heal or demands immediate magical intervention, Endurance is extremely fluid. It recovers rapidly to maximum capacity as soon as active hostile threats are pacified.',
        col2Text2:
            'This creates dynamic, high-stakes tactical combat where players can afford to push their characters to their limits in individual encounters without suffering permanent, campaign-ending penalties.',
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Technical schematic showing the dual-pool interaction between transient Endurance and permanent Health.',
        col2Text3:
            "However, this fluid stamina shield is balanced by a second, far more unforgiving reservoir of life: Health. Every wound that depletes Endurance also chips away at a character's actual physical resilience, creating a slow-burning timer on their adventuring day.",
        col3Text1: "The Core Interface:\n'How is damage allocated?'",
        col3Text2:
            'When an attack successfully lands, damage is dealt concurrently to both pools. Typically, for every 1 point of damage inflicted, 1 point of Endurance is lost, and a proportion (often 100% or slightly lower depending on class modifiers) is permanently deducted from the main Health pool. While Endurance recovers spontaneously, Health can only be restored through the intentional act of camping or resting at an inn.',
        col3Text3:
            "'Affirmative: System balances short-term tactical risks with long-term strategic logistics.'",
        encryptionHint: 'TACTICAL STAMINA BYPASS CODE',
        decryptionKey: 'ENDURANCE',
    },
    {
        id: 'endurance_mechanics',
        unit: 'ENDURANCE POOL',
        session: 'TACTICAL STAMINA',
        title: 'LOGISTICS LOG // STAMINA & COMBAT FATIGUE',
        japaneseTitle: 'STAMINA & EXHAUSTION',
        fileRef: 'FILE_REF: POE_DESIGN_DOC_02',
        clearance: 'LEVEL 4 (SYSTEM_ARCHITECT)',
        status: 'DECRYPTED',
        summary:
            "An in-depth analysis of the transient Endurance pool. It details how momentary fatigue governs active encounters, how spells interact with stamina, and the mechanical consequences of letting a character's guard drop entirely during skirmishes.",
        col1Number: '2',
        col1Italic:
            "'He is down, but not dead.' In classic fantasy, heroes are routinely beaten to the ground only to stand up once the dust settles. The Endurance system models this narrative troupe perfectly without requiring constant resurrection spells.",
        col1Text:
            "If a party member's Endurance reaches 0, they are removed from the battle state. However, they are not dead. Instead, they lie unconscious, vulnerable to area-of-effect spells but protected from direct targeting. Once combat concludes, they immediately regain consciousness with a sliver of Endurance.",
        col1TextExtra:
            'This elegant buffer completely changes the pacing of difficult encounters, turning would-be total party wipes into opportunities for cinematic, back-to-the-wall comebacks.',
        col1Notice:
            'SYSTEM_NOTICE:\n[FATIGUE_STATE] // COMPILING SYSTEM STATUS INDICATORS\nWARNING: UNCONSCIOUS RECOVERY IMPOSSIBLE IF GLOBAL HEALTH IS EXHAUSTED.',
        col2Text1:
            "Tactical healing spells and abilities (such as a Priest's Restoring Radiance or a Paladin's Lay on Hands) primarily restore Endurance, not Health. This maintains combat momentum and prevents healers from becoming simple health-point vending machines between fights.",
        col2Text2:
            'Because combat healing targets Endurance, characters can be repeatedly revived from unconsciousness during a particularly brutal battle, simulating a desperate, cinematic struggle against overwhelming odds.',
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Combat simulation detailing Endurance recovery rates and revival protocols.',
        col2Text3:
            'This makes short-term tactical choices highly impactful. Players must decide whether to consume valuable spell slots to keep a frontliner conscious, or let them rest while secondary tanks absorb incoming pressure.',
        col3Text1: "Active Dialogue:\n'Should we retreat?'",
        col3Text2:
            "A fighter's shield cracks under a dragon's breath. Their Endurance is dangerously low, but their overall Health is still relatively full. The player must choose: retreat and let the Endurance pool replenish naturally, or press forward and risk letting the fighter fall unconscious, exposing the squishier backline to hostile attacks.",
        col3Text3:
            "'Decision matrix: Temporary tactical retreat is highly recommended to preserve frontline positioning.'",
        encryptionHint: 'COMBAT RESET PARADIGM KEY',
        decryptionKey: 'STAMINA',
    },
    {
        id: 'health_mechanics',
        unit: 'HEALTH POOL',
        session: 'BODILY HARM',
        title: 'MEDICAL LOG // CUMULATIVE TRAUMA & REST',
        japaneseTitle: 'PERMANENT BODILY HARM',
        fileRef: 'FILE_REF: POE_DESIGN_DOC_03',
        clearance: 'LEVEL 5 (S-CLASS)',
        status: 'DECRYPTED',
        summary:
            'Detailed investigation of the permanent Health pool. This pool governs actual physical integrity, wounds, and systemic trauma. Its depletion represents permanent bodily harm, ultimately leading to permanent death (Maimed/Killed state).',
        col1Number: '3',
        col1Italic:
            'Stamina can be recovered with a quick breath or a minor spell, but true physical trauma leaves lasting scars. Health represents the physical limits of the human body to sustain structural, anatomical damage.',
        col1Text:
            "Every point of damage that penetrates the Endurance layer permanently drains the core Health pool. When a character's Health is reduced to zero, they do not simply fall unconscious; they are either permanently killed (if permadeath is enabled) or severely Maimed, reducing their stats until they can find a safe place to rest.",
        col1TextExtra:
            'This division ensures that every combat encounter has actual long-term gravity, forcing a constant evaluation of resources as the group ventures deeper into ancient, forgotten ruins.',
        col1Notice:
            'CRITICAL_NOTICE:\n[MAIMED_STATE] // IRREVERSIBLE SYSTEM ATTRIBUTION\nEFFECT: SEVERE PENALTIES TO ALL STATS. CHARACTERS DIE PERMANENTLY IF REDUCED TO 0 HEALTH AGAIN.',
        col2Text1:
            'Because Health does not regenerate automatically, it acts as a strategic limiter on the adventuring day. Even if a party breeze through battles with flawless tactics, minor chip damage accumulates over hours, slowly draining their overall life force.',
        col2Text2:
            'This forces players to make critical strategic decisions: when to turn back, when to consume precious camping supplies to set up camp in a dangerous dungeon, and when to pay for premium lodging at a local inn.',
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Schematic demonstrating cumulative trauma mapping and irreversible health decay curves.',
        col2Text3:
            "This prevents the notorious '15-minute adventuring day' common in other tabletop-style RPGs, where spellcasters dump all high-level spells in one room and immediately retreat to sleep without any mechanical friction.",
        col3Text1: "Strategic Analysis:\n'The cost of exploration'",
        col3Text2:
            'With limited camping supplies allowed (determined by difficulty level), players must budget their expeditions. Do they risk exploring one more dark chamber with a half-health wizard, or do they establish camp now, sacrificing one of their rare resting kits?',
        col3Text3:
            "'Strategic directive: Resource conservation is paramount. Explore with high vigilance.'",
        encryptionHint: 'CUMULATIVE ATTRITION OVERRIDE',
        decryptionKey: 'TRAUMA',
    },
    {
        id: 'design_philosophy',
        unit: 'DESIGN PHILOSOPHY',
        session: 'OBSIDIAN LABS',
        title: 'RESEARCH NOTE // EXHAUSTION VS DAMAGE',
        japaneseTitle: 'EXHAUSTION VS DAMAGE',
        fileRef: 'FILE_REF: POE_DESIGN_DOC_04',
        clearance: 'LEVEL MAX (SYSTEM_ROOT)',
        status: 'DECRYPTED',
        summary:
            "An epistemological breakdown of Obsidian's mechanical breakthrough. This study explains how the dual-pool system elegantly captures classical high-fantasy themes of bodily wear and exhaustion without subjecting players to tedious survival management.",
        col1Number: '4',
        col1Italic:
            "Obsidian's dual-pool system is a masterpiece of mechanical storytelling. It maps the literary drama of fantasy novels directly into hard gameplay mechanics.",
        col1Text:
            'In fantasy literature, heroes rarely die from a single slash. Instead, they are battered, bruised, and exhausted over long journeys, carrying their wounds like heavy burdens. The split between Endurance and Health replicates this exact feeling: combat is intense and risky, but the real threat is the creeping hand of cumulative attrition.',
        col1TextExtra:
            'This elegant marriage of story and rules elevates Pillars of Eternity into an elite tier of game systems design, serving as an inspiration for role-playing mechanics.',
        col1Notice:
            'SYSTEM_NOTICE:\n[PHILOSOPHY_STATIONS] // COMPILING LITERARY EQUALIZER\nTHE DUAL-POOL DESIGN SUCCESSFULLY MARRIES TACTICAL DEPTH WITH LONG-TERM LOGISTICS.',
        col2Text1:
            'By decoupling combat recovery from long-term healing, Obsidian solved one of the oldest game design puzzles: how to make combat challenging without forcing players to pause after every encounter to wait for slow health regeneration or spam low-level healing cantrips.',
        col2Text2:
            'Healers can focus on casting fun, active spells in combat rather than acting as designated post-fight cleanup crew. Meanwhile, the player still feels the authentic gravity of physical peril, knowing that every single combat encounter carries a permanent cost to their core Health.',
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Flowchart demonstrating the balance loop between active combat and long-term expedition management.',
        col2Text3:
            'The dual-pool system is an architectural marvel of role-playing game systems design, demonstrating that mechanical elegance can directly reinforce narrative stakes and deliver an unforgettable sense of rugged adventure.',
        col3Text1: "Concluding Statement:\n'All things must decay'",
        col3Text2:
            'Every battle fought is a negotiation with mortality. Endurance is the temporary shield of youth and stamina; Health is the unyielding ledger of time and trauma. Together, they form the twin pillars of classic adventuring.',
        col3Text3:
            "'Design paradigm: Flawless execution. A model for modern fantasy role-playing games.'",
        encryptionHint: 'ROOT COGNITIVE EQUILIBRIUM BYPASS',
        decryptionKey: 'DESIGN',
    },
]
