import type {
  CharacterSummary,
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
  TheoreticalConcept,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '029',
  code: 'DOSSIER 0029',
  role: 'ALGORITHM OPERATOR',
  department: 'DEPT OF NATURAL RESOURCES (DNR)',
  archive: 'WIREGRASS BASIN ARCHIVE',
  status: 'STATUS: NON-HUMAN OPERATING SYSTEM',
  name: 'DANGOTE SAGE',
  title: '029: DANGOTE SAGE',
  subtitle:
    'THE REGIONAL DIRECTOR / STRUCTURAL MARXIST | PHILOSOPHY: LOUIS ALTHUSSER (THE REPRESSIVE STATE APPARATUS)',
  systemId: 'DNR-DIR-8819-SAGE',
  subJurisdiction: 'WIREGRASS QUADRANT 04',
  threatToBiology: 'ABSOLUTE / IRREVOCABLE',
  threatToBiologyDetails: {
    summary:
      'The State as an algorithmic machine that does not breathe, does not bleed, cannot be appealed to through sympathy, and mathematically crushes human and organic life to balance the ledger.',
    dimensions: [
      {
        vector: 'PHILOSOPHICAL: ERADICATION OF THE HUMAN SUBJECT',
        altheusserianConcept: 'Process Without a Subject (Reading Capital, 1965)',
        content:
          'In Louis Althusser\'s structural Marxism, history is a "process without a subject." To Sage, human beings are not precious individuals endowed with free will, moral souls, or innate dignity; they are merely fleshy, biological "bearers of structures" (Trager). Compassion, fear, tears, fatigue, and grief are categorized by Sage as uncalibrated glandular spasms and systemic line noise. A civilian weeping over a family farm is processed identically to an operating system catching a syntax error: it is neither hated nor pitied; it is programmatically erased.',
      },
      {
        vector: 'TACTICAL & ENVIRONMENTAL: MECHANICAL ORDER VS. FERAL NATURE',
        altheusserianConcept: 'Repressive State Apparatus (RSA Monopoly of Force)',
        content:
          'The Wiregrass Basin is a feral, decaying swamp filled with organic rot, unmetered blackwater, and informal human squatter networks. Sage commands the Department of Natural Resources (DNR) not to preserve nature, but to subdue and pave it with mathematical grids. He reclassifies wetlands not out of environmental care, but as legal tactical warheads to sever logistics and bankrupt oligarchs. His airboats, synchronized Drone Wardens, and concrete bunkers represent the cold, inorganic machine of the State suffocating living, breathing biological chaos.',
      },
      {
        vector: 'PSYCHOLOGICAL: SAGE\'S PATHOLOGICAL TERROR OF FLESH',
        altheusserianConcept: 'The Paranoia of the Form & The Vacuum Armor',
        content:
          'Sage is himself pathologically terrified of biology. He maintains his office frozen at 68 degF (humidity fixed at 38%), wears razor-starched wool creases, hides his ocular vectors behind polarized aviators, and radiates the scent of rubbing alcohol, spray-starch, and ozone. He views sweat, mud, touch, and emotional vulnerability as literal existential contaminants. His militant Althusserian bureaucracy is an armored exoskeleton built to prevent the messy, decomposing reality of organic life from penetrating his fragile psyche.',
      },
    ],
  },
  operativeFunction:
    'Embodied Enforcement of State Hegemony via Administrative Inertia',
  apparatusAlignment:
    'Direct RSA Mandate (Armed Drones, Injunctions, Eviction Filings)',
  pathologicalDefense:
    'Total Bureaucratic Disembodiment vs. Feral Organic Chaos',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING PULSE',
    value: '<= 60 BPM',
    subtext: 'Under terminal stress',
    status: 'nominal',
  },
  {
    label: 'STARTLE REFLEX',
    value: '0.000 (ERADICATED)',
    subtext: 'Acoustic/tactile immune',
    status: 'eradicated',
  },
  {
    label: 'OCULAR VECTOR',
    value: 'INTERPELLATING GAZE',
    subtext: 'Polarized aviators (firewall)',
    status: 'active',
  },
  {
    label: 'VOCAL TONE',
    value: 'MODULATED FLATLINE',
    subtext: 'Unvarying 140 Hz drone',
    status: 'nominal',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'RSA_EXEC',
    state: 'GRANTED',
    protocol: 'Full State Monopoly of Force',
    active: true,
  },
  {
    token: 'ISA_RESIST',
    state: 'ABSOLUTE',
    protocol: 'Immune to Rhetoric & Sentiment',
    active: true,
  },
  {
    token: 'INTERPELLATION',
    state: 'ACTIVE',
    protocol: 'Halts Civilian Will on Utterance',
    active: true,
  },
  {
    token: 'STARTLE_REFLEX',
    state: '0.000 ms',
    protocol: 'Eradicated by Conditioning',
    active: false,
  },
  {
    token: 'EMPATHY_INDEX',
    state: '0.000',
    protocol: 'Null Cognitive Coefficient',
    active: false,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'BILLY FAE BOOTH',
    recordId: '031',
    role: 'BAILIFF',
    quote:
      'He don\'t walk like a human man. He moves like a surveyor\'s transit on rails. He served an eviction during a tornado and didn\'t even squint when the tin roof tore off.',
  },
  {
    name: 'ZAP APPLEBROOKE',
    recordId: '004',
    role: 'GENERAL STORE',
    quote:
      'Sage stood on my porch for twenty minutes without breathing visible mist in forty-degree weather. Handed me a padlock citation with ink so black it looked like wet tar.',
  },
  {
    name: 'MASSIMO MOORRI',
    recordId: '013',
    role: 'HYDROGEOLOGIST',
    quote:
      'You cannot reason with Dangote Sage because Dangote Sage isn\'t an interlocutor. He is a carbon-based terminal executing state firmware.',
  },
];

export const THEORETICAL_CONCEPTS: TheoreticalConcept[] = [
  {
    id: 'rsa',
    title: 'REPRESSIVE STATE APPARATUS (RSA)',
    category: 'ALTHUSSERIAN MECHANICS',
    summary:
      'Functions predominantly by direct violence and institutional physical coercion (the army, the police, the prisons, the courts, the regulatory enforcement cadres). Whereas Ideological State Apparatuses (ISAs--schools, churches, media) rule through tacit social consent and voluntary belief, the RSA steps in as the blunt material claw whenever ideology fails to maintain total production compliance. Sage does not seek your agreement; he executes your physical compliance.',
    philosophicalAnchor: 'Louis Althusser, "Ideology and Ideological State Apparatuses" (1970)',
    wiregrassApplication:
      'Direct deployment of Armed Drone Wardens and summary water-cutoff padlocks without judicial delay or rhetorical compromise.',
    keyPoints: [
      'Operates through physical/administrative coercion over ideological consent',
      'Unified command centralized directly under state executive authority',
      'Intervenes decisively when civilian consensus fractures',
    ],
  },
  {
    id: 'interpellation',
    title: 'INTERPELLATION ("HEY, YOU THERE!")',
    category: 'ALTHUSSERIAN MECHANICS',
    summary:
      'The constitutional mechanism by which state ideology transforms biological individuals into ideological subjects. In Althusser\'s classic formulation, a police officer hails a pedestrian: "Hey, you there!" The individual turns around, recognizing that the hail was addressed specifically to them, and in that very turning, is constituted as a subject under law. Sage\'s voice operates as an instantaneous interpellative weapon that paralyses biological agency.',
    philosophicalAnchor: 'Althusserian Subject-Constitution Theory',
    wiregrassApplication:
      'The 140 Hz unvarying vocal drone freezes subjects in legal inertia, converting citizens into compliant legal objects.',
    keyPoints: [
      'Transformative hailing mechanism that enforces subjectification',
      'The subject freely chooses their submission to the Symbolic Order',
      'Pre-empts resistance before physical confrontation is initiated',
    ],
  },
  {
    id: 'process-without-subject',
    title: 'PROCESS WITHOUT A SUBJECT',
    category: 'ALTHUSSERIAN MECHANICS',
    summary:
      'History is not propelled by heroic human wills, ethical intentions, or subjective morality, but by the relentless, impersonal contradiction of systemic structures. Dangote Sage rejects human agency--including his own. He does not view himself as an "author" of decisions, but merely the anatomical stylus through which the economic base inscribes its imperatives upon the basin.',
    philosophicalAnchor: 'Anti-Humanist Structural Marxism (Reading Capital, 1965)',
    wiregrassApplication:
      'Complete refusal to personalize decisions; evictions are treated as structural arithmetic rather than interpersonal conflict.',
    keyPoints: [
      'Elimination of bourgeois humanist teleology and hero myths',
      'Systems operate through structural logic rather than personal intentionality',
      'The individual is a support/bearer (Trager) of production relations',
    ],
  },
  {
    id: 'structural-overdetermination',
    title: 'STRUCTURAL OVERDETERMINATION',
    category: 'ALTHUSSERIAN MECHANICS',
    summary:
      'No crisis in the Wiregrass Basin is singular or purely natural. Every marsh dry-out, farm foreclosure, and water-table dispute is overdetermined--the convergence of legal statutes, zoning codes, historical racial dynamics, market supply chains, and climatic feedback loops. Sage calculates these converging forces with algorithmic precision.',
    philosophicalAnchor: 'Freudo-Marxist Overdetermination (Surdetermination)',
    wiregrassApplication:
      'Algorithmic synthesis of water-rights claims, soil saturation telemetry, and commodity futures into single enforcement warrants.',
    keyPoints: [
      'Multiple autonomous contradictions converging at a historical conjuncture',
      'Rejection of simplistic mono-causal economism or environmentalism',
      'Precision calculation of systemic tipping points and regulatory leverage',
    ],
  },
  {
    id: 'threat-to-biology',
    title: 'THREAT TO BIOLOGY: ABSOLUTE / IRREVOCABLE',
    category: 'ANTI-HUMANIST AXIOM',
    summary:
      'The State Apparatus as an algorithmic machine that does not breathe, does not bleed, cannot be appealed to through sympathy, and mathematically crushes human and organic life to balance the ledger. Fleshy biological existence (tears, fatigue, fear, generational roots) is treated as friction coefficients in the machinery of administrative hegemony.',
    philosophicalAnchor: 'Althusserian Anti-Humanism & The Biopolitical State Apparatus',
    wiregrassApplication:
      'Total subordination of the Wiregrass wetlands and human squatter communities to mathematical zoning grids, Drone Warden sweeps, and irrevocable aquifer padlocks.',
    keyPoints: [
      'Eradication of the human subject: individuals as mere biological bearers (Trager) of structural relations',
      'Mechanical order vs. feral nature: wetlands converted into legal tactical warheads rather than living ecosystems',
      'Psychological firewall: bureaucracy as hermetic armor defending against the terror of organic rot and mortality',
    ],
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'GIVEN CIRCUMSTANCES & TRIANGULATED TESTIMONY',
    tag: 'BASE REALITY',
    objective:
      'Sage administers DNR Region IV from a blast-hardened, climate-chilled concrete bunker. Humidity is fixed at 38%, temperature at 68 degF. He does not take personal telephone calls, eat in public view, or deviate from printed itinerary schedules.',
    details: [
      {
        label: 'Internal Reality & Beliefs',
        content:
          'He regards human empathy as an uncalibrated glandular spasm. To him, the Wiregrass Basin is not land; it is a computational ledger of sovereign water-rights parcels that must be compelled into thermodynamic equilibrium.',
      },
      {
        label: 'Triangulated Field Reports',
        content:
          'Billy Fae Booth notes Sage\'s lack of blink frequency during formal eviction hearings. Zap Applebrooke reports Sage treating human pleas like static line noise on a military transceiver. Massimo Moorri validates that Sage\'s decisions are strictly reproducible algorithmic outputs.',
      },
    ],
  },
  {
    number: '02',
    title: 'WANT, OBSTACLE, RELATIONSHIP (TACTICAL WARHEAD)',
    tag: 'CONFLICT VECTOR',
    cards: [
      {
        title: 'THE WANT',
        content:
          '6:00 AM Tuesday Seizure. Execute irrevocable federal-state injunction sealing the Basin aquifer pump stations without a single fired bullet.',
      },
      {
        title: 'THE OBSTACLE',
        content:
          'Sheriff Ryan David [001]. Localist customary law, armed deputies, and informal tribal alliances stalling state procedural jurisdiction.',
      },
      {
        title: 'THE RELATIONSHIP',
        content:
          'Paperwork as Tactical Warhead. Sage leverages a Class-1 Amphibian Migratory Crossing zoning mandate to invalidate the Sheriff\'s vehicular authority entirely.',
      },
    ],
  },
  {
    number: '03',
    title: 'PERSONALIZING CIRCUMSTANCES & THE CRUCIBLE',
    tag: 'INNER CONDITIONING',
    quote:
      'If I admit one emotional exception for a grieving widow or generational farmer, the entire structural levee collapses and the swamp drowns us all.',
    subBoxes: [
      {
        title: 'CRUCIBLE EXERCISE: ALGORITHMIC SORTING',
        content:
          'Every morning at 0500 hours, Sage systematically sorts 100 contentious civilian petitions into binary compartments: [COMPLIANT] or [ENFORCEMENT_VECTOR]. Any emotional agitator in the lobby is treated not with anger, but with geometrical silver paperclips precisely binding their files for summary eviction. Compassion is cataloged as systemic drift.',
      },
    ],
  },
  {
    number: '04',
    title: 'PHYSICAL GROUNDING & FOUNTAIN PEN RITUAL',
    tag: 'MATERIAL ANCHOR',
    objective:
      'The physical epicenter of Sage\'s state authority is a custom-milled matte-black German fountain pen with a rhodium-plated platinum nib. Kept inside an airtight brushed-aluminum velvet box, the pen is filled daily using a medical-grade glass syringe of archival, tamper-proof carbon black ink.',
    quote:
      'When Sage signs an asset forfeiture or condemnation decree, the nib glides with zero acoustic friction across 90-lb legal parchment. In his hand, handwriting is not self-expression; it is the silent, decapitating guillotine of administrative foreclosure.',
  },
  {
    number: '05',
    title: 'DISCOVERED PSYCHOLOGY & TACTICAL CASE STUDIES',
    tag: 'EMPIRICAL BEHAVIOR',
    instances: [
      {
        id: '1',
        title: 'INSTANCE 1: ZAP APPLEBROOKE & PADLOCK VS PR',
        description:
          'When Applebrooke threatened to summon regional news crews over store padlocks, Sage didn\'t blink or negotiate. He silently calculated the public relations fallout index (0.04), handed Zap a pre-stamped certified mail voucher, and ordered the padlock welded shut on camera.',
      },
      {
        id: '2',
        title: 'INSTANCE 2: MASSIMO MOORRI & ALGORITHMIC WARDENS',
        description:
          'Moorri attempted to present hydrologic moral nuance regarding basin drainage. Sage replaced the conversation by deploying two autonomous rotor Drone Wardens outside Moorri\'s research trailer, pinging his coordinates every four minutes to confirm behavioral subservience.',
      },
      {
        id: '3',
        title: 'INSTANCE 3: NICK YOHO & UN-INTERPELLATED SKIFF GLITCH',
        description:
          'When river-drifter Nick Yoho completely ignored Sage\'s megaphone summons--treating the officer like a passing cloud--Sage experienced a 4-second cognitive syntax lock. The refusal of the subject to turn around when hailed shook his operating assumptions down to the sub-layer.',
      },
    ],
  },
  {
    number: '06',
    title: 'BIOMECHANICAL CHOICE & PORTABILITY CHECK',
    tag: 'KINESICS',
    details: [
      {
        label: 'FOUR KINESIC RULES',
        content:
          '* Orthogonal Vector: Move along cardinal grid axes only; right-angle pivot on heel.\n* Gliding Script: Hands never rise above diaphragm level; economic efficiency.\n* Interpellating Gaze: Blind stare behind black aviators locking target\'s pupils.\n* Modulated Flatline: Voice pitch perfectly neutral, monotone, and deaf to emotional pitch.',
      },
      {
        label: 'PORTABILITY CHECK VS. EOLITH MADDER [039]',
        content:
          'When confronted by Eolith Madder\'s mystic ecofeminist prophecies in the dead forest, Sage did not engage theological debate. He maintained physical distance of precisely 8.5 feet, read Subsection 12.B aloud, and systematically sprayed fluorescent orange survey paint onto the sacred cypress tree.',
      },
    ],
  },
  {
    number: '07',
    title: 'TEXTUAL ENCOUNTER: THE OLIGARCH & GANGRENOUS TOE',
    tag: 'DIALECTIC COLLISION',
    objective:
      'During closed-door confrontation with timber baron Light Becker, Becker cited Michels\' Iron Law of Oligarchy, claiming that all systems collapse into personal greed. Sage retorted without elevating his vocal cadence:',
    quote:
      'You mistake yourself for an oligarch, Mr. Becker. In our architecture, you are merely a gangrenous toe on an industrial foot. If you fail to comply with automated runoff thresholds by 1700 hours, we do not debate your wealth--we excise the digit and balance the books.',
  },
  {
    number: '08',
    title: 'VERIFICATION & KNIFE TO THROAT EVENT',
    tag: 'TERMINAL THRESHOLD',
    alert:
      'INCIDENT FILE: BECKER PHYSICAL ASSAULT (04-19)\nWhen Becker shattered his composure and held a serrated buck-knife against Sage\'s jugular--exerting an estimated 4.2 lbs of carotid pressure that drew a single bead of capillary blood--Sage did not swallow, blink, or recoil.',
    quote:
      'Title 18, United States Code, Section 111, Assault on a designated federal-state land official. You have approximately twelve seconds to withdraw the edge before the four infrared sniper designations presently centered on your thoracic cavity initiate neutralization.',
    objective:
      'Four synchronized red laser dots converged on Becker\'s chest from the bunker vents. Becker surrendered the weapon shaking uncontrollably; Sage immediately smoothed his collar without taking a deep breath.',
  },
  {
    number: '09',
    title: 'EXTERNAL AESTHETICS, REGALIA & FIREWALL',
    tag: 'VISUAL SEMIOTICS',
    cards: [
      {
        title: 'CLASS-A WOOL TUNIC',
        content:
          'Immaculate olive-drab; double-creased with starch so rigid it deflects brambles.',
      },
      {
        title: 'CAMPAIGN HAT',
        content:
          'Brim positioned precisely two fingers above bridge of nose; perfectly level.',
      },
      {
        title: 'CORCORAN JUMP BOOTS',
        content:
          'Spit-shined black mirrors; soles replaced with sound-dampening vulcanized rubber.',
      },
      {
        title: 'AVIATORS (FIREWALL)',
        content:
          'Polarized black lenses worn indoors. Denies interlocutors ocular feedback.',
      },
    ],
  },
  {
    number: '10',
    title: 'THE CATALYST OF THE VOID / ONGOING CRUCIBLE',
    tag: 'THE GLITCH',
    alert:
      'ENCOUNTER: ADINCE LOUVIN [054] & THE RUPTURED MIRROR\nThe solitary fissure in Sage\'s armor occurred during an audit with blind herbal mystic Adince Louvin. Unaware of the aviators, Louvin reached out and placed a warm, mud-caked palm directly over Sage\'s sternum, quoting Swedenborgian Correspondences:\n"The natural world is only the outer coat of the spiritual city, child. Why are you freezing inside your clothes?"',
    quote:
      'For six seconds, Dangote Sage\'s heart spiked from 58 to 142 BPM. When his sunglasses dropped and cracked against the concrete floor, observers saw not a ruthless commissar, but the hollow, terrified eyes of an un-interpellated ghost screaming inside a tomb of olive wool.',
  },
];

export const ARCHIVE_CHARACTERS: CharacterSummary[] = [
  {
    id: '029',
    recordNumber: '029',
    name: 'Dangote Sage',
    title: 'The Regional Director / Structural Marxist',
    philosophy: 'Louis Althusser (Repressive State Apparatus)',
    status: 'NON-HUMAN OPERATING SYSTEM',
    threatLevel: 'ABSOLUTE / IRREVOCABLE',
    clearance: 'S-CLASS [LEVEL 5]',
    apparatusAlignment: 'Direct RSA Mandate (State Monopolies of Force)',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Embodied enforcement of state hegemony via administrative inertia. Operates as an algorithmic operator with zero startle reflex and an unvarying 140 Hz drone.',
  },
  {
    id: '001',
    recordNumber: '001',
    name: 'Sheriff Ryan David',
    title: 'County Sheriff / Localist Patriarch',
    philosophy: 'Tribal Sovereignty & Customary Precedent',
    status: 'CIVILIAN CONFLICT VECTOR',
    threatLevel: 'ELEVATED / INTERMEDIATE',
    clearance: 'B-CLASS [LEVEL 2]',
    apparatusAlignment: 'Local Kinship Alliances vs State Procedural Codes',
    avatarUrl:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Armed defiance of state jurisdiction in the Wiregrass Basin. Stalls procedures using informal alliances until invalidated by Class-1 amphibian zoning mandates.',
  },
  {
    id: '004',
    recordNumber: '004',
    name: 'Zap Applebrooke',
    title: 'General Store Proprietor & Postmaster',
    philosophy: 'Informal Mercantile Autonomy',
    status: 'INTERPELLATED SUBJECT',
    threatLevel: 'LOW / SYSTEMIC COMPLIANT',
    clearance: 'C-CLASS [LEVEL 1]',
    apparatusAlignment: 'Surrendered to Padlock Enjunctions',
    avatarUrl:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Key rural witness who stood face-to-face with Sage during forty-degree weather, noting Sage did not produce breath vapor while delivering foreclosure padlocks.',
  },
  {
    id: '007',
    recordNumber: '007',
    name: 'Nick Yoho',
    title: 'River-Drifter & Unregistered Skiff Pilot',
    philosophy: 'Un-Interpellated Vagrancy (Pre-Subject)',
    status: 'SYSTEMIC ANOMALY / UNMAPPED',
    threatLevel: 'COGNITIVE HAZARD',
    clearance: 'RESTRICTED / NO FILE',
    apparatusAlignment: 'Immune to Ideological State Apparatuses',
    avatarUrl:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Caused a 4-second syntax lock in Dangote Sage by completely ignoring a state megaphone hail, demonstrating immunity to ideological interpellation.',
  },
  {
    id: '013',
    recordNumber: '013',
    name: 'Massimo Moorri',
    title: 'Chief Hydrogeologist',
    philosophy: 'Empirical Hydrology & Resource Equilibrium',
    status: 'SURVEILLED OPERATIVE',
    threatLevel: 'MODERATE INTELLECTUAL',
    clearance: 'A-CLASS [LEVEL 4]',
    apparatusAlignment: 'Monitored by Algorithmic Rotor Drone Wardens',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Validated that Sage is not an interlocutor but a carbon-based terminal executing state firmware. Monitored continuously at his research trailer.',
  },
  {
    id: '031',
    recordNumber: '031',
    name: 'Billy Fae Booth',
    title: 'County Bailiff',
    philosophy: 'Procedural Fatalism',
    status: 'STATE APPARATUS SUB-BEARER',
    threatLevel: 'NOMINAL COGNITIVE',
    clearance: 'B-CLASS [LEVEL 2]',
    apparatusAlignment: 'Physical Bailiff Cadre under Sage Direct RSA',
    avatarUrl:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Testified that Sage moved like a surveyor\'s transit on rails and served an eviction during a tornado without squinting as the tin roof tore off.',
  },
  {
    id: '039',
    recordNumber: '039',
    name: 'Eolith Madder',
    title: 'Mystic Ecofeminist & Wetland Protector',
    philosophy: 'Organic Pantheism & Feral Resistance',
    status: 'IDEOLOGICAL ADVERSARY',
    threatLevel: 'TACTICAL FRICTION',
    clearance: 'D-CLASS [SURVEILLED]',
    apparatusAlignment: 'Anti-Apparatus Organic Swamp Collectivism',
    avatarUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Confronted Sage with ancient swamp prophecies in the dead forest; Sage kept exactly 8.5 feet distance and systematically sprayed fluorescent paint onto the cypress.',
  },
  {
    id: '054',
    recordNumber: '054',
    name: 'Adince Louvin',
    title: 'Blind Herbal Mystic & Swedenborgian Seer',
    philosophy: 'Swedenborgian Correspondences & Unconditioned Spirit',
    status: 'SYSTEMIC BREACH CATALYST',
    threatLevel: 'EXISTENTIAL MIRROR BREACH',
    clearance: 'S-CLASS AUDIT RESTRICTED',
    apparatusAlignment: 'Uncontained by Physical or Ideological State Apparatus',
    avatarUrl:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'The only entity capable of piercing Sage\'s armor. Placed a hand on Sage\'s sternum asking why he was freezing inside his clothes, causing his pulse to spike to 142 BPM.',
  },
  {
    id: '082',
    recordNumber: '082',
    name: 'Arthur Becker',
    title: 'Timber Baron & Aquifer Oligarch',
    philosophy: 'Oligarchic Extraction & Market Dominance',
    status: 'EXCISED DIGIT / NEUTRALIZED',
    threatLevel: 'PREVIOUS PHYSICAL ASSAULT',
    clearance: 'CONFISCATED / INCARCERATED',
    apparatusAlignment: 'Defeated by Automated Runoff Threshold Enforcements',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop&sat=-100',
    summary:
      'Held a serrated knife to Sage\'s jugular. Sage did not recoil, giving Becker 12 seconds before sniper neutralization. Becker broke and surrendered.',
  },
];
