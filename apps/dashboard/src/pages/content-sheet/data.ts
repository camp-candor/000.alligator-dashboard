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
        id: '2b_9042',
        unit: 'UNIT 2B',
        session: 'SESSION 9042',
        title: 'SHORT STORY // THE CAGE OF MEMORIES',
        japaneseTitle: 'CLASSIFIED DOCUMENTS',
        fileRef: 'FILE_REF: NIER_AUTO_9S_2B',
        clearance: 'LEVEL 5 (S-CLASS)',
        status: 'ENCRYPTED',
        summary:
            'This document contains operational records regarding the deployment of internal YoRHa Model E units. Classified Level 5. Access is strictly forbidden to all YoRHa personnel except the Commander. Requests for amendments to access privileges must be submitted during regular sessions of the Council of Humanity.',
        col1Number: '1',
        col1Italic:
            'As if cutting through the swirling dust, a close-combat weapon flashed. The Type-40 Tactical Sword. A state-of-the-art military blade issued to units fighting on the front lines. The electricity enveloped around the blade burst, and a spherical machine body flew through the air.',
        col1Text:
            'A machine lifeform, having lost its head, ceased all movement. A few seconds later, its conical torso collapsed onto the sand and exploded. Two other bodies, already reduced to wreckage, were caught in the blast, raining down as metal fragments in the surrounding area.',
        col1TextExtra:
            'After the roar and the hot wind dissipated, only the sound of the wind peculiar to the desert remained.',
        col1Notice:
            'SYSTEM_NOTICE:\n[DATA_CORRUPTED] // ERROR 404: LORE_FRAG_MISSING\nRE-INITIALIZING ARCHIVE STREAM...',
        col2Text1:
            'As the dust haze began to thin, a humanoid silhouette emerged. Softly curved shoulders and waist. The shapely legs extending from a skirt hem above the knees revealed the silhouette to be that of an adult female.',
        col2Text2:
            "To be precise, she was neither an 'adult' nor a 'female'. The owner of that silhouette was not human, nor did she possess any biological gender. YoRHa Android Unit 2 Model B--commonly known as 2B. A model specialized in close combat.",
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'A gritty, minimalist monochromatic illustration of YoRHa Unit 2B in a technical manual layout.',
        col2Text3:
            'It has already been a long time since humanity departed from this Earth. Driven by the alien invasion, humans were forced to escape to the Moon. Now, the surface has become a desolate battlefield between the machine lifeforms--servants of the aliens--and the androids tasked with their annihilation.',
        col3Text1:
            "Sheathing her blade, 2B called out to the space behind her.\n'Is that all of them?'",
        col3Text2:
            'Responding to her query, an object hovering about two meters above the ground lowered its altitude. It was a tactical support unit known as a Pod. Possessing a rectangular head and four arms of varying sizes, it primarily moves through the air but is also capable of underwater operations. Equipped with a myriad of functions to support YoRHa androids, including long-range attacks against hostile entities, situational analysis, communications, and emergency first aid.',
        col3Text3:
            "'Affirmative: No hostile readings detected within a five-kilometer radius from the access point.'",
        encryptionHint: 'RECONNAISSANCE UNIT ENCRYPTION DETECTED',
        decryptionKey: 'YORHA',
    },
    {
        id: '9s_4028',
        unit: 'UNIT 9S',
        session: 'SESSION 4028',
        title: 'SHORT STORY // THE BOX OF SOULS',
        japaneseTitle: 'CLASSIFIED OBSERVATION: 9S',
        fileRef: 'FILE_REF: NIER_AUTO_2B_9S',
        clearance: 'LEVEL 4 (A-CLASS)',
        status: 'ENCRYPTED',
        summary:
            'This document contains the personal data and ego transition records of the scanner model Unit 9S during the YoRHa Project. Since this unit possesses high intellectual curiosity and keen intuition, there is an extremely high risk of him reaching the core truths of the project. Regular surveillance and reset measures by Model E are required.',
        col1Number: '2',
        col1Italic:
            "'...Hey, 2B. Do you think we androids have souls?' 9S smiled self-deprecatingly as he looked up from the hacking console. His black visor completely obscured the wavering emotion in his eyes.",
        col1Text:
            'To his question, 2B makes no reply. She simply continues to wipe her tactical blade in silence. For her, that question is nothing more than an echo of a memory that has been repeated countless times, only to be buried in oblivion each time.',
        col1TextExtra:
            'A cold silence resonates between the rusted steel girders of the ruined city. The only connection left between them was the faint signal chime alerting them of incoming lunar server syncs.',
        col1Notice:
            'SYSTEM_NOTICE:\n[PSYCHE_LOG_LOADED] // COMPILING SELF-AWARENESS INDEX\nALERT: DEVIATION DETECTED IN LOGICAL SEGMENTS.',
        col2Text1:
            '9S is a cutting-edge scanner model. Though his direct combat output is low, he excels at information analysis and taking electronic control through hacking. His deep connection to electronic space is synonymous with uncovering the very essence of this world--namely, the secret of the androids and machine lifeforms.',
        col2Text2:
            "'Once again, our data will be synchronized. Everything we are is written into the Bunker server,' he murmured, tracing his fingers along his head unit console. 'Is that truly proof that we lived?'",
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Technical visual overlay demonstrating YoRHa Unit 9S memory sector scans.',
        col2Text3:
            "The fate of scanner units who uncover the truth is, without exception, 'disposal'. And the one destined to swing that blade is none other than the quiet combat unit fighting by his side--2B's true model designation.",
        col3Text1:
            "'Pod. Initiate ego data backup.'\n'Report: Backup complete. However, minor errors detected in emotional log sectors.'",
        col3Text2:
            "'It's fine. That is my... our own box--our soul,' 9S smiled gently, stepping back into the shadows of the ruins. Behind him, 2B could only watch, her hand trembling as she gripped the hilt of her blade.",
        col3Text3:
            "'Warning: Abnormal surge detected in target's emotional waveform. Surveillance will continue.'",
        encryptionHint: 'ELECTRONIC SCAN LOGIC BYPASS REQUIRED',
        decryptionKey: 'SOUL',
    },
    {
        id: 'a2_1082',
        unit: 'UNIT A2',
        session: 'SESSION 1082',
        title: 'ROGUE PROFILE // THE BLADE OF REVENGE',
        japaneseTitle: 'WANTED PROFILE: A2',
        fileRef: 'FILE_REF: NIER_AUTO_A2_ROGUE',
        clearance: 'LEVEL 5 (S-CLASS)',
        status: 'ENCRYPTED',
        summary:
            "This document records the tracking status of the android 'A2' (Attacker No. 2), the sole survivor of the Pearl Harbor Descent Mission who has since deserted from YoRHa. Upon discovery, she is subject to immediate decommissioning. Under strict classified orders, dissemination to general units is prohibited.",
        col1Number: '3',
        col1Italic:
            "'The past has long been discarded. All that remains for me is to slice every last one of them to pieces.' Standing in the desolate ruins of the desert, the former prototype android A2 spoke. Her frame was covered in grime and exposed black internal housing.",
        col1Text:
            'The Pearl Harbor Descent Mission. They were nothing but an experimental squad. Abandoned by Command, having lost all her companions, and forced to face the cruel reality, she became the incarnation of vengeance. Her hatred toward the machine lifeforms and the treacherous YoRHa Command is her sole remaining drive.',
        col1TextExtra:
            "Cutting off her long, flowing hair, she slung her deceased companion's tactical sword over her shoulder, vanishing back into the dry desert wind. Even the quiet warnings of her Pod went unheeded.",
        col1Notice:
            'SYSTEM_NOTICE:\n[WANTED_POSTER] // REBEL DETECTED IN SECTOR C\nTARGET LETHAL TO ALL GENERAL UNITS.',
        col2Text1:
            'A2 (Attacker Type 2) is a prototype unit that served as the base for the formal deployment models like 2B and 9S. She is equipped with the Berserk Mode, sacrificing her defense parameters to unleash overwhelming close-quarters physical offense.',
        col2Text2:
            'There is no destination for her journey. Only her silent rebellion against this tragic world that deceived and abandoned her beloved companions sustains her steps.',
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Rogue android Unit A2 physical and system breakdown outline.',
        col2Text3:
            "'Why do you fight, A2? There is no command from the Council of Humanity for your battle.' An android once asked her during a confrontation. She simply smiled coldly and raised her blade. 'It is my will.'",
        col3Text1:
            "'Warning: Massive energy readings approaching. Speculated to be YoRHa execution squad.'\n'...Let them come. I'll send them all to hell together.'",
        col3Text2:
            'The core of a machine lifeform and the black box of an android are structurally identical substances. This fact highlights the ultimate pointlessness of her struggle, yet she no longer had any reason to stop.',
        col3Text3:
            "'Proposal: Prompt evacuation from this sector recommended. Survival rate: 24%.'",
        encryptionHint: 'LIMITER OVERRIDE SECTOR DECRYPTION REQUIRED',
        decryptionKey: 'REBEL',
    },
    {
        id: 'project_gestalt',
        unit: 'PROJECT GESTALT',
        session: 'HUM-0001',
        title: 'PROJECT REPORT // PROJECT GESTALT',
        japaneseTitle: 'HUMAN GESTALT PROTOCOLS',
        fileRef: 'FILE_REF: HUM_ERA_REPLICANT',
        clearance: 'LEVEL MAX (SYSTEM_ROOT)',
        status: 'ENCRYPTED',
        summary:
            'This document records the core parameters of Project Gestalt, initiated after the Shinjuku collapse of 2003 to separate human souls (Gestalts) from their bodies to avoid the incurable White Chlorination Syndrome. The total failure of this plan and the subsequent extinction of humanity must be completely hidden from all YoRHa units.',
        col1Number: '4',
        col1Italic:
            'In the year 2053, on a collapsing Shinjuku rooftop, a single man carrying a dark book (the Original Gestalt) commits to distributing his soul and maso to others. This was the beginning of everything--and the beginning of the end.',
        col1Text:
            'Separating humanity into physical vessels (Replicants) and souls (Gestalts). This plan to escape the White Chlorination Syndrome seemed flawless at first. However, the moment that self-awareness bloomed within the Replicants--vessels that were supposed to remain mindless--the gears of collapse began to deviate.',
        col1TextExtra:
            "Over thousands of years, the two variants of 'humanity' slaughtered each other as monsters, culminating in the final collapse of Gestalts. Currently, not a single genuine human being remains on this planet.",
        col1Notice:
            'SYSTEM_NOTICE:\n[CRITICAL_TRUTH] // LUNAR_SERVER_RECORDS\nWARNING: THE MOON IS AN EMPTY SHELL. NO HUMANS REMAIN.',
        col2Text1:
            'The YoRHa Project is a massive deception designed to fabricate and broadcast the lie that remnants of humanity survive on the Moon. This gives despairing androids a grand purpose--a cause worth fighting for.',
        col2Text2:
            "The cry of 'For the glory of mankind' dissolves into empty space. The YoRHa unit itself is designed to be completely wiped out once the deception is set in stone. A backdoor is intentionally left open, erasing all trace of the project to pave the way for the next generation of models.",
        col2Image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
        col2ImageAlt:
            'Project Gestalt system blueprint. Complete analysis of Gestalt and Replicant separation.',
        col2Text3:
            'A god manufactured from deceit, a cause born of lies. The androids are trapped in an eternal loop of slaughter and death, fighting for a master who was never there.',
        col3Text1:
            "'Inquiry: What is the nature of the entity we risk our lives to protect?'\n'Answer: Undefined. It is merely a protocol required for system maintenance.'",
        col3Text2:
            'The human genetic data repositories on the Moon, and the automated servers mimicking the Council of Humanity. As long as they keep running, this battlefield of lies (Earth) will spin forever.',
        col3Text3: "'Everything is designed to perish.'",
        encryptionHint: 'ROOT COGNITIVE LIMITER BYPASS REQUIRED',
        decryptionKey: 'TRUTH',
    },
]
