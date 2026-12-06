import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '010',
  code: 'DOSSIER 0010',
  role: 'THE ROOT DOCTOR / ARCHITECT OF INSURRECTION',
  department: 'PALMETTO THICKET SANCTUARY // TILTED CYPRESS CABIN // DECENTRALIZED INSURGENT CELL',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 010',
  status: 'STATUS: UNTRACKED SURVEILLANCE VOID // SHAMANIC ROOTING // ACTIVE MOBILIZING MYTH',
  name: 'CAMP INDIANS',
  title: '010: CAMP INDIANS',
  subtitle:
    'THE ROOT DOCTOR / ARCHITECT OF INSURRECTION | PHILOSOPHY: GEORGES SOREL (THE MOBILIZING MYTH & PURIFYING VIOLENCE)',
  systemId: 'SOREL-010-CAMP-INSURRECTION',
  subJurisdiction: 'WIREGRASS BASIN // PALMETTO THICKET // GLOPRATCHET CORRIDOR',
  threatToBiology:
    'SORELIAN MOBILIZING MYTH, SUICIDAL FANATIC INSURGENCY & PURIFYING VIOLENCE SACRAMENT',
  threatToBiologyDetails: {
    summary:
      'Weaponizing the irrational subconscious through syncretic Creek and hoodoo rootwork to construct an apocalyptic "Mobilizing Myth" (Sorel, 1908). Convincing broken timber-cutters, bankrupt farmers, and discarded high school athletes that the swamp is a living god demanding elite blood sacrifice, transmitting absolute immunity beliefs (war-roots) to unleash decentralized industrial sabotage against Glopratchet infrastructure.',
    dimensions: [
      {
        vector: 'SOREL\'S MOBILIZING MYTH & PURIFYING VIOLENCE (GEORGES SOREL, 1908)',
        altheusserianConcept: 'The Irrational General Strike & Moral Resurrection Through Blood',
        content:
          'Sorel dismantles liberal intellectualism and gradual reform. The masses cannot be moved by spreadsheets, historical materialism, or logic; they require an all-encompassing, irrational, emotionally overwhelming myth that bypasses the intellect. Violence is not a tragic necessity, but a morally restorative, holy force that cleanses the human spirit of bourgeois cowardice and obedience.',
      },
      {
        vector: 'THE PSYCHOLOGICAL WAR-ROOT: HEX-BASED INDUSTRIAL INSURGENCY',
        altheusserianConcept: 'Psychological Terrorization Over Physical Parity',
        content:
          'Fabricating mojo bags from graveyard dirt, rusted iron wire, and bone dust, convincing desperate boys they are invisible to surveillance drones and impervious to bullets. Painting hexes in pig\'s blood on automated Glopratchet pumping stations not to rust steel, but to strike primal psychological panic into corporate contractors, inducing total operational stoppages that union petitions could never achieve.',
      },
      {
        vector: 'THE EXISTENTIAL TRAUMA GAP: BURNING FIRE TO HOLD BACK THE DARK',
        altheusserianConcept: 'Fanatic Myth as Trauma Cloak Over Absolute Powerlessness',
        content:
          'Camp\'s apocalyptic dogma is an agonizing defense mechanism against her certainty that the swamp is already dead and the corporate machine has already won. Knowing the roots will not stop bullets, she would rather watch the county\'s youth burn in glorious, tragic defiance than slowly rot in the sterile glow of Glopratchet commercials.',
      },
    ],
  },
  operativeFunction:
    'Rootwork Fabrication, Sorelian Mobilizing Myth Engineering, Psychological Insurrection, Partisan Deserter Radicalization',
  apparatusAlignment:
    'Georges Sorel (Reflections on Violence) // Unorthodox Syndicalist Insurgency // Syncretic Creek & Hoodoo Mysticism',
  pathologicalDefense:
    'The Shamanic Rooting, The Fanatic\'s Stare, The Prophetic Whisper Masking Agonizing Hopelessness and Terror of Swamp Death',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'SHAMANIC ROOTING DENSITY',
    value: '0.000 Hz (EARTH GROUNDED)',
    subtext: 'Barefoot pelvic center; zero cervical tension; rooted like deep bald cypress taproots',
    status: 'alert',
  },
  {
    label: 'OCULAR BLINK RATE',
    value: '0.02 BLINKS/MIN',
    subtext: 'The Fanatic\'s Stare: unblinking ocular clarity bypassing intellect to consume soul',
    status: 'active',
  },
  {
    label: 'GAIT CADENCE',
    value: '1.2 MPH (HYPNOTIC SWAY)',
    subtext: 'Serpentine predator glide; slow rhythmic sway of hips inducing narcotic compliance',
    status: 'nominal',
  },
  {
    label: 'RATIONAL LOGIC INDEX',
    value: '0.000 (PURGED)',
    subtext: 'Sorelian irrationality: logic rejected as the chain masters use to bind slaves',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'SORELIAN_MOBILIZING_MYTH',
    state: 'ACTIVE',
    protocol: 'Weaving irrational apocalyptic narratives that bypass logic to inspire heroic, purifying violence.',
    active: true,
  },
  {
    token: 'WAR_ROOT_FABRICATION',
    state: 'WEAPONIZED',
    protocol: 'Grinding graveyard dirt, bone, and rusted wire into mojo bags that convince broken boys they are bulletproof.',
    active: true,
  },
  {
    token: 'SHAMANIC_ROOTING',
    state: 'UNBLINKING',
    protocol: 'Deep pelvic gravity and barefoot grounding into clay, nullifying external physical or rhetorical panic.',
    active: true,
  },
  {
    token: 'FANATIC_STARE',
    state: 'CONSUMING',
    protocol: 'Microscopic blink rate locking onto counterparty subconscious to strip logical defenses.',
    active: true,
  },
  {
    token: 'PROPHETIC_WHISPER',
    state: 'RESONANT',
    protocol: 'Smoky, rhythmic alto cadence drawing out vowels to force listeners into physical and mental compliance.',
    active: true,
  },
  {
    token: 'PIG_BLOOD_INSURGENCY',
    state: 'WEAPONIZED',
    protocol: 'Painting syncretic Creek and hoodoo hexes on Glopratchet pumping stations to terrify corporate contractors.',
    active: true,
  },
  {
    token: 'DESERTER_RADICALIZATION',
    state: 'ACTIVE',
    protocol: 'Intercepting broken, discarded football casualties from Theidocidy Jones (026) and molding them into martyrs.',
    active: true,
  },
  {
    token: 'LOGIC_ERADICATION',
    state: 'PURGED',
    protocol: 'Treating intellectual spreadsheets and historical materialism as cowardly infections of the ruling class.',
    active: true,
  },
  {
    token: 'TRAUMA_CLOAK_BURNING',
    state: 'CRITICAL',
    protocol: 'Stoking suicidal revolutionary fires to distract from the agonizing reality that the swamp is already dead.',
    active: true,
  },
  {
    token: 'SWEDENBORGIAN_VOID_COLLAPSE',
    state: 'SHATTERED',
    protocol: 'Total structural collapse when Adince Louvin (054) exposes the war-roots as masks of suffocating despair.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'Orbie Mayhaw',
    role: 'Marxist Machinist // Historical Materialism',
    recordId: '052',
    quote:
      'The Marxist Machinist relies on historical materialism and class consciousness. Orbie thinks Camp Indians is peddling dangerous, irrational fairy tales that distract the workers from understanding the means of production.',
  },
  {
    name: 'Charity Vaughn',
    role: 'Generational Crone // Generational Sabotage',
    recordId: '003',
    quote:
      'The Generational Crone blows up infrastructure using highly calculated, covert, untraceable methods. Charity views Camp Indians as a reckless, noisy fanatic. Camp views Charity as a coward, because violence must be public and heroic to be purifying.',
  },
  {
    name: 'Zap Applebrooke',
    role: 'PR Architect // Bernaysian Manipulation',
    recordId: '004',
    quote:
      'The PR Architect rules by manufacturing synthetic myths (commercials, billboards). Zap\'s algorithms cannot predict a mob of men driven by an apocalyptic prophecy; she is the only person fighting him on his own psychological battlefield.',
  },
  {
    name: 'Snake Crotch',
    role: 'Ursine Gator-Matron // Swamp Sovereign',
    recordId: '006',
    quote:
      'She maintains a silent, feral synergy with Snake Crotch (006). While the Gator-Matron is the physical sovereign who defends her borders with axes, Camp Indians is the spiritual sovereign who wages psychological war.',
  },
  {
    name: 'Theidocidy Jones',
    role: 'Gridiron Warlord // Civic Sovereign',
    recordId: '026',
    quote:
      'When the Gridiron Warlord destroys the bodies of his high school football players and discards them, Camp Indians intercepts them. She replaces their loyalty to the team with her Sorelian myth, turning them into her own private, fanatic insurgency.',
  },
  {
    name: 'Adince Louvin',
    role: 'Mystic Structural Engineer // Doctrine of Correspondences',
    recordId: '054',
    quote:
      'There is no holy war here, sister. There is no purifying fire. This bag of dirt, your hexes, your prophecies... they aren\'t the weapons of a prophet. They are the spiritual correspondence of an absolute, paralyzing, suffocating despair.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE PALMETTO THICKET, OBJECTIVE FACTS & SORELIAN INTERNAL REALITY',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and spiritual reality. The actor must entirely discard the modern, liberal instinct to "educate," "reform," or "reason" with the oppressed. To Camp Indians, logic is the chain the masters use to bind the slaves.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Camp Indians lives completely off the grid in a tilted, cypress-plank cabin deep in the palmetto thickets. Her home smells perpetually of drying tobacco, sulfur, and crushed pine needles. She is entirely untracked by the digital surveillance state.\n* She does not organize labor unions or sign petitions. She creates "war-roots"--mojo bags filled with graveyard dirt, crushed bone, and rusted iron wire. She tells the desperate men of the basin that these roots make them invisible to corporate cameras and impervious to state bullets.\n* She practices the Insurrectionist Hex. She paints ancient Creek and hoodoo symbols on the doors of automated Glopratchet pumping stations.\n* She maintains a silent, feral synergy with Snake Crotch (006). While the Gator-Matron is the physical sovereign who defends her borders with axes, Camp Indians is the spiritual sovereign who wages psychological war.\n* She deliberately targets the broken casualties of Theidocidy Jones (026). When the Gridiron Warlord destroys the bodies of his high school football players and discards them, Camp Indians intercepts them. She replaces their loyalty to the team with her Sorelian myth, turning them into her own private, fanatic insurgency.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Camp believes that the intellect is a coward\'s organ. Spreadsheets, historical materialism, and political theory will never start a fire. Only faith, terror, and myth can move the human animal to action.\n* She believes that the corporate empire of Zap Applebrooke is a rotting, castrating disease. True spiritual purity can only be achieved by physically tearing down his infrastructure with crowbars and fire.\n* She believes that violence is holy. It is the only mechanism that can wash away the humiliation of poverty and obedience. A man who dies burning a corporate drone is a martyr who has cleansed his soul.\n* She believes that whether her magic is "scientifically real" is totally irrelevant. The belief in the magic is the weapon.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HER',
        content:
          '* Orbie Mayhaw (052): The Marxist Machinist relies on historical materialism and class consciousness. Orbie thinks Camp Indians is peddling dangerous, irrational fairy tales.\n* Charity Vaughn (003): The Generational Crone blows up infrastructure using highly calculated, covert, untraceable methods. Charity views Camp Indians as a reckless, noisy fanatic. Camp views Charity as a coward, because violence must be public and heroic to be purifying.\n* Zap Applebrooke (004): The PR Architect rules by manufacturing synthetic myths (commercials, billboards). Zap\'s algorithms cannot predict a mob of men driven by an apocalyptic prophecy; she is the only person fighting him on his own psychological battlefield.',
      },
      {
        label: 'THE GAP (THE ENGINE OF THE CHARACTER)',
        content:
          'Camp Indians believes she is the holy conduit of the Bleeding Earth, a fearless prophet orchestrating a righteous, purifying war that will cleanse the basin of its corporate parasites. The reality--the tragic, profoundly buried gap the actor must navigate--is that Camp Indians knows the magic isn\'t real. She knows the war-roots will not stop a 9mm bullet. She is sending broken, desperate boys to their slaughter. Her absolute, fanatic devotion to the "Myth" is a massive, agonizing trauma response to her own utter powerlessness. She knows the swamp is dying. She knows the corporations have already won the physical war. She orchestrates this violent, suicidal insurgency because she is so profoundly, unspeakably terrified of the silence of defeat. She would rather watch the boys of the county burn to death in acts of glorious, meaningless defiance than watch them slowly rot to death in the sterile glow of a Glopratchet television commercial. Her fanaticism is just a blazing campfire built to hold back the dark.',
      },
    ],
  },
  {
    number: '2',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'THE 1:00 AM CYPRESS CABIN BEAT & OVERRIDING RATIONAL CONDITIONING',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Georges Sorel into a specific, high-stakes, actionable beat. The creation of a Mobilizing Myth cannot be acted abstractly; it must be grounded in tactical, interpersonal psychological manipulation and the eradication of fear.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is 1:00 AM inside the dimly lit, sulfur-scented cypress cabin. A terrified, nineteen-year-old former offensive lineman--his knee destroyed by Theidocidy Jones, his family facing foreclosure by Glopratchet\'s shell companies--has come to her in the dark. He is trembling, broken, and suicidal.\nIn this exact beat, Camp Indians wants to execute a total psychological override. Her objective is not to comfort him or offer him a job. She wants to place a heavy, blood-stained "war-root" into his trembling hand and inject him with the Myth of the Bleeding Earth. She wants to completely eradicate his rational fear of prison, death, and corporate security. She wants to transform this shivering, broken child into a fearless, irrational, Sorelian martyr, turning him around and sending him out the door with a can of gasoline to burn down a Glopratchet substation.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'The boy\'s rational, systemic conditioning. The boy knows that Glopratchet has security cameras, armed drones, and police on the payroll. He is crying, explaining the logical consequences of attacking the facility--that he will be shot, or his mother will be evicted. The obstacle is the paralyzed, rational brain of a citizen who has been trained to obey the Managerial State.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* From the Broken Player: Camp needs his absolute, unthinking, fanatic devotion. She relates to him not as a patient to be healed, but as raw, unshaped clay that must be molded into a bullet.\n* From the War-Root (The Prop): She relates to the small leather bag of dirt and bone as if it contains a localized nuclear explosion. It is the physical anchor for the Myth.\n* From Rational Logic: She relates to his logical arguments with profound, hissing disgust. Logic is the language of the enemy.',
      },
    ],
  },
  {
    number: '3',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE "MAGIC IF" & THE MOBILIZING OVERRIDE CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a woman who views logic as an infection and violence as a holy sacrament. The actor must completely eradicate the instinct to be a "nurturing mother."',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely, physically believed that thinking before you act was the exact disease that allows evil men to rule the world--how would I react to someone expressing caution?\nI would look at them with the exact same disgust I would feel if I saw a tumor growing on their face. I would view their caution as a spiritual rot that needs to be violently cut out.\nIf I truly believed that the only way a man can regain his soul is to burn down the building of the man who enslaved him--even if he dies doing it--how would I hand him a match? I would not hesitate. I would hand it to him with the soaring, ecstatic joy of a priest handing out communion.\nIf my cabin was the only place in the world where the corporate algorithms couldn\'t reach, what would the air feel like? The physical sensation is one of thick, heavy, intoxicating smoke. The air outside is sterile and dead; the air in my cabin is alive, ancient, and hallucinogenic. I do not breathe normally; I inhale the spirits of the mud. I am a hypnotherapist rewiring the motherboard of the human brain.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the eradication of logic and the transmission of fanaticism.\n\n* The Exercise: The "Mobilizing Override." The actor is placed in a dimly lit rehearsal room. Five other actors enter the room. The other actors are given a series of highly logical, terrifying, mathematically certain facts (e.g., "The building is surrounded by fifty armed men," "We have no weapons," "We will mathematically lose").\n* The Task: The actor playing Camp Indians must convince the group to charge out the door to certain death without ever countering their logic with facts.\n* The Psychological Condition: The actor must not yell or engage in debate. They must use intense, unblinking eye contact, rhythmic, hypnotic vocal cadences, and overwhelming emotional conviction to bypass the logic. They must project absolute, terrifying certainty in a higher, mystical victory. When the actor can make a room full of people ignore absolute mathematical certainty and feel a surging, irrational desire to charge into a fire based entirely on the power of a story, the baseline of the Architect of Insurrection is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'PHYSICAL GROUNDING',
    tag: 'FABRICATING THE SORELIAN WAR-ROOT (INDEPENDENT ACTIVITY)',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, pungent, and deeply tactile reality of rootwork, providing a stark physical contrast to the invisible, psychological nature of her warfare.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Camp Indians is sitting in the heavy, humid heat of her cypress cabin, illuminated only by a kerosene lantern. She is physically fabricating a Sorelian "war-root."\n\n* The Task: She must use a heavy, rough-hewn stone mortar and pestle to grind a mixture of dried graveyard dirt, rusted iron shavings, and sharp fragments of animal bone. She must meticulously cut a small square of red flannel, place the crushed mixture inside, and bind it tightly with thick, black, wax-coated twine, tying a complex series of knots.\n* The Physical Constraints: The iron shavings are sharp and cut the fingertips. The wax twine is stiff and requires immense tension in the hands to pull the knots tight. The smell of the sulfur and bone dust is acrid, burning the back of the throat.\n* The Execution: The actor must perform this act of mystical fabrication with the precise, rhythmic, terrifying devotion of a bomb-maker assembling a detonator. She does not rush. She grinds the bone with heavy, deliberate, circular force. When she pulls the wax twine tight, she snaps it with a sharp, violent jerk, sealing the intention into the bag. Her breathing is synchronized with the grinding. This activity drills the core physical paradox of the character: executing the delicate, archaic, physical craft of folk magic as a direct mechanism for mass industrial terrorism.',
      },
    ],
  },
  {
    number: '5',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'THREE EMPIRICAL ENCOUNTERS, POV MONOLOGUE & DIVERGENCE LIST',
    objective:
      'We must test Camp Indians\' Sorelian philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "voodoo witch." We must force the actor into situations where her Mobilizing Myth clashes violently with the shifting political and corporate landscapes of the basin.',
    instances: [
      {
        id: 'INSTANCE_01',
        title: 'INSTANCE 1: THE REJECTION OF MATERIALISM (ORBIE MAYHAW, 052)',
        description:
          'Orbie Mayhaw (052), the Marxist Machinist, visits the cabin. Orbie brings a beautifully machined, unregistered rifle barrel. Orbie tries to engage Camp in a conversation about organizing the timber workers, quoting Marxist historical materialism. Orbie argues that the workers need to understand the means of production, and that Camp\'s "spooky magic" is an opiate that distracts them from real, systemic revolution.\n\nExpected Behavior: Defending her magic, arguing about religion, or kicking Orbie out.\n\nDiscovered Behavior: A terrifying, profound, ecstatic amusement. Camp does not get defensive. The actor\'s body settles into a state of heavy, swaying, hypnotic relaxation. She looks at Orbie\'s pristine gun barrel and sees a useless, cold piece of math. She laughs--a deep, smoky, vibrating sound. She leans forward, her voice dropping into a mesmerizing, rhythmic cadence: "You can\'t start a fire with a textbook, Orbie. You think a hungry man wants to read a spreadsheet about class consciousness? These boys don\'t care about the means of production. They need a ghost to follow. I don\'t give them guns; I give them the belief that they are bulletproof. You build the iron. I build the fanatic. And the fanatic will beat the iron every time." She discovers that she views intellectual logic as the ultimate, pathetic weakness of the revolutionary left.',
      },
      {
        id: 'INSTANCE_02',
        title: 'INSTANCE 2: THE DISRUPTION OF THE SPECTACLE (ZAP APPLEBROOKE, 004)',
        description:
          'Zap Applebrooke (004), the PR Architect, has realized that a rash of unexplainable vandalism at his pumping stations is linked to her cabin. Zap arrives in his pearl-white Denali. Zap operates on Bernaysian manipulation. He attempts to re-frame her, offering her a lucrative contract to become the "official spiritual consultant" for a new line of organic Glopratchet, trying to subsume her terrifying myth into a safe, consumable corporate brand.\n\nExpected Behavior: Screaming curses at him, threatening him with a hex, or acting like a crazed witch.\n\nDiscovered Behavior: Absolute, unblinking, cosmic terrorization. Camp does not cast a spell. Confronted with the architect of the Spectacle, she executes a sudden, physiological grounding. She steps off her porch, sinking her bare feet into the red clay. She does not look at his money. She looks directly into the terrified, soft, cowardly core of the billionaire. She does not yell; she projects a mythic, undeniable prophecy: "You think you can buy the dark, Zap. You think you can put a barcode on the mud. But I have seen the roots wrapping around your throat. Your algorithms can\'t predict a man who isn\'t afraid to die. I am waking them up. And when they come for your glass house, they won\'t want your money. They will want the blood in your neck." She discovers the ecstatic joy of watching a man who relies on PR absolutely shatter in the face of primal, irrational terror.',
      },
      {
        id: 'INSTANCE_03',
        title: 'INSTANCE 3: THE REJECTION OF THE COVERT (CHARITY VAUGHN, 003)',
        description:
          'Charity Vaughn (003), the Generational Crone, sends an operative to the cabin with a briefcase full of untraceable cash and a collection of burner phones, asking Camp to coordinate her workers for a quiet, surgical strike on a fiber-optic hub to avoid police detection.\n\nExpected Behavior: Accepting the funds or politely declining.\n\nDiscovered Behavior: Absolute, suffocating disgust. Confronted with Charity\'s calculated, covert warfare, Camp feels the deep irritation of a zealot asked to hide her faith. She kicks the briefcase off her porch. She rejects the burner phones: "Tell the widow she is a coward. You don\'t cleanse the earth by sneaking in the dark like a thief. The violence must be seen! It must be loud! It must be a holy fire that burns in the broad daylight so the whole county can smell the smoke! Take your plastic phones back to the museum. We don\'t hide." She discovers that she views survival and stealth as secondary to the spiritual necessity of the grand, public, violent gesture.',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          'When Camp Indians is standing on her porch at 3:00 AM, looking toward the distant, glowing aura of the Glopratchet industrial lights on the horizon, listening to the crickets, what is her continuous, unspoken internal voice?\n\n"They are all asleep. Hooked up to the machines, drinking the poison, staring at the screens. The elites think they have paved over the human soul. They think they have regulated the wild right out of the blood. They haven\'t. It is just waiting for the match. If I tell them the truth--that we are poor, that we are outgunned, and that we are mathematically doomed--they will just put their heads back down and die. I cannot tell them the truth. The truth is a cage. I have to tell them the Myth. I will weave the story so deep into their bones that they forget how to be afraid. I will send them into the fire, and even as they burn, they will feel like gods. It is the only mercy I have left to give them."',
      },
      {
        label: 'THE DIVERGENCE LIST',
        content:
          'This catalogs where Camp\'s private dogma diverges from objective human reality--the structural engine of her dramatic vulnerability:\n\n* Camp believes her Sorelian myth is a righteous, holy cure for the disease of the corporate state. The truth is, her myth is a massive, untreated trauma response; she is profoundly, agonizingly hopeless, and she uses the spectacular violence of others to distract herself from the fact that the swamp is already dead.\n* Camp believes she is empowering the broken boys of the basin. The truth is, she is exploiting them just as ruthlessly as the corporations do, sending them to prison or the grave as cannon fodder for a war she knows they cannot win.\n* Camp believes she is the master of the irrational. The truth is, if she ever encounters a force that strips away the myth and forces her to look at the actual, bleeding corpses of the boys she sent to die (like a true mystic), her shamanic armor will instantly shatter, and the terrified, grieving old woman underneath will be brutally exposed.',
      },
    ],
  },
  {
    number: '6',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE SHAMANIC ROOTING & THE HYPNOTIC SWAY',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the root-grinding activity to isolate the biomechanical architecture of the character. How does a woman walk, sit, and breathe when her body is the physical anchor for the absolute, irrational, mesmerizing power of the Mobilizing Myth?',
    cards: [
      {
        title: 'THE POSTURE (THE SHAMANIC ROOTING)',
        content:
          'The actor must center their energy deep in the pelvis and the bare feet. She does not wear shoes. When she stands on the dirt or the wooden floorboards, she stands with her feet wide, physically rooting herself into the earth. Her upper body, however, is entirely devoid of tension. Her shoulders are relaxed, draped like heavy fabric.',
        subtext: 'Biomechanics: Grounded Pelvic Anchor / Zero Cervical Strain',
      },
      {
        title: 'THE GAIT (THE HYPNOTIC SWAY)',
        content:
          'When she walks, she does not march or stomp. She glides with a slow, rhythmic, almost imperceptible sway of the hips. The actor must move with the mesmerizing, unpredictable grace of a predator that is in absolutely no hurry. She bypasses the rational brain of the observer through the sheer, narcotic rhythm of her movement.',
        subtext: 'Kinematics: Serpentine Predator Motion / Subconscious Entrainment',
      },
      {
        title: 'THE OCULAR REALITY (THE FANATIC\'S STARE)',
        content:
          'This is the core of the physical choice. Camp uses eye contact to bypass the intellect and strike the subconscious. The actor must drastically reduce their blink rate. When someone speaks to her, she looks at them with the heavy, unblinking, terrifying clarity of a hypnotist. Her eyes do not judge; they consume. She looks at the scene partner as if she can see the exact shape of their soul vibrating beneath their skin.',
        subtext: 'Ocular Metric: 0.02 Blinks/Min / Hypnotic Soul Absorption',
      },
      {
        title: 'THE VOCAL IMPEDIMENT (THE PROPHETIC WHISPER)',
        content:
          'She completely eradicates anger, shouting, or defensive high-pitched tones from her voice. She never yells. To yell is to admit a loss of control. She speaks in a low, resonant, smoky alto. She utilizes a deliberate, rhythmic, almost musical cadence, drawing out her vowels. She speaks in the cadence of a spell, lowering her volume so the listener is forced to lean in, surrendering their physical autonomy to hear her.',
        subtext: 'Acoustics: Smoky Alto Resonance / Sub-Audible Infrasonic Dominance',
      },
    ],
    details: [
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'The actor must practice delivering catastrophic, life-altering commands while physically navigating the profound constraint of absolute, hypnotic relaxation.\n\n* The Drill: The actor must engage in a high-stakes scene with a partner who is frantic, armed, and demanding immediate, logical answers to a crisis.\n* The Impediment: The actor playing Camp must absolutely refuse to match the partner\'s panic. They must maintain the Shamanic Rooting. They must look at the weapon, look at the partner\'s sweating face, and deliver a devastatingly irrational, poetic, mythic prophecy regarding the partner\'s destiny. The actor must use the Prophetic Whisper and the Hypnotic Sway to completely drain the adrenaline and logic from the room, proving that mysticism is an impenetrable armor against rationality.',
      },
      {
        label: 'THE PORTABILITY CHECK',
        content:
          'Would this swaying, barefoot, whispering, hypnotic physicality work for Catharsis Gale (021), the Jukebox Guerrilla who is also a woman of profound detachment?\n\n* The Test: No. Catharsis is a critic. Catharsis\'s stillness is clinical and granite. Catharsis stands behind a bar and looks at you like an x-ray machine, freezing you in place. Camp Indians is an agitator. Camp\'s stillness is fluid and shamanic. Camp sways, drawing you in. Catharsis wants you to see the ugly truth in the mirror; Camp wants you to close your eyes and believe the beautiful lie. The physical choice is earned because it is uniquely rooted in Sorel\'s theory of the irrational, mobilizing power of myth.',
      },
    ],
  },
  {
    number: '7',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: '11:00 PM CABIN CLASH WITH THEIDOCIDY JONES (026)',
    objective:
      'We place this mesmerizing, shamanic, Sorelian architecture into direct dramatic collision with its absolute philosophical and political antithesis: the rigid, authoritarian, civic fascism of the Gridiron Warlord.',
    quote:
      'You broke his bones for a plastic trophy, Theidocidy. You taught him how to hate the boys in the next county, but you didn\'t give him a soul. He is not your soldier anymore. Your scoreboard is dead. I gave him the root. I gave him the fire. He doesn\'t play by your whistle now; he answers to the mud. Try to touch him. See what happens when a boy stops fearing the referee and starts believing he is a god.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER',
        content:
          'It is 11:00 PM inside the sulfur-scented cabin. Theidocidy Jones (026), the Gridiron Warlord, has marched into the palmetto thickets. Jones\'s starting middle linebacker--a boy whose knee was destroyed by Jones\'s own brutal tactics--has gone missing from the team hospital. Jones operates on Schmittian sovereignty; he demands absolute jurisdiction over his players\' lives. He has tracked the broken boy to Camp\'s cabin. Jones expects to use his massive, roaring, physical intimidation to drag the boy back to the locker room to maintain the civic illusion of the Team. He finds the boy sitting behind Camp Indians, clutching a leather war-root, his eyes wide with fanatic devotion.',
      },
      {
        label: 'THE EXECUTION AS REPETITION',
        content:
          'The actor playing Camp must never deliver her lines as a defensive, frightened old woman, nor as a screaming witch. She must process Jones\'s roaring, totalitarian fury with microscopic, terrifying, hypnotic precision, treating his reliance on "the scoreboard" and "civic authority" as a pathetic, hilarious, deeply insulting illusion.\nWhen Jones bellows about "my player," "jurisdiction," and "the rules," Camp must process his words as the barking of a chained dog. Every line Camp delivers must be a heavy, crushing, mystical rejection of his reality. She speaks with the patient, terrifying warmth of a god explaining the universe to a microbe.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'For the actor playing Camp, Theidocidy Jones cannot be treated simply as a massive, dangerous football coach.\n\n* The Substitution: The actor must substitute Jones for a loud, blustering, terrified child wearing a plastic crown, screaming that he is the king of a sandbox, completely unaware that a massive tsunami is currently cresting over the wall behind him. Camp is the ocean.\nWhen Jones attempts to push past her to grab the boy, Camp does not reach for a weapon. She executes the Shamanic Rooting, planting her bare feet into the floorboards. She does not raise her voice. She looks directly into the furious, tactical eyes of the Warlord and delivers her manifesto on the Myth in a smoky, resonant whisper.',
      },
    ],
  },
  {
    number: '8',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'THE THROAT GRAB, ZERO PHYSICAL RESISTANCE & PSYCHOLOGICAL RUTHLESSNESS',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie panic when the civic reality violently breaches her primitive perimeter.',
    quote:
      'Do it. Break my neck. The boy is watching. If you kill me, you make me a saint. You ignite the match. He will burn your stadium to the ground with you inside it. You have no power here, coach. You only control the living. I command the ghosts.',
    details: [
      {
        label: 'THE VERIFICATION CHECK',
        content:
          'During the confrontation, Jones realizes that philosophical arguments will not penetrate the mystic\'s hold over his player. Driven to absolute, roaring Schmittian fury by her subversion of his authority, Jones snaps. He executes a sudden, uncompromising kinetic movement. The massive, thick-necked coach lunges forward, grabbing Camp Indians by the throat with his heavy, calloused hand, physically lifting her onto her toes, roaring that he will crush her windpipe if she doesn\'t order the boy to leave with him.\n\n* Did the physical choice survive? Did the actor maintain the Shamanic Rooting? Did she gasp, claw frantically at his hand, or scream for the boy to help her?\n* The Failure Point: If the actor playing Camp flinches, engages in a frantic, sweaty struggle, kicks her legs, or shows standard human adrenaline and panic, the entire architecture of the character has collapsed. If she fights or cowers like a normal human trying to survive an assault, she is just a victim. She has abandoned the absolute superiority of the Architect of Insurrection.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          'When the physical assault occurs, Camp\'s trauma response must be profoundly psychological, mystical, and terrifyingly calm, masking her physical vulnerability with the absolute armor of the Myth.\n\n* The Physical Rebuild: When the massive hand closes around her throat, Camp\'s muscles must not contract into a defensive, struggling ball. She must instantly go completely, terrifyingly limp. She offers zero physical resistance. The actor must lock their cervical spine, keeping their head perfectly still, inches from the sweating, roaring coach\'s face.\n* The Internal Shift: The physical assault is terrifying, but showing fear breaks the spell over the boy watching them. The violence is just data. She uses her own impending death as the ultimate radicalizing fuel for the martyr behind her.\n* The Execution: The actor must not blink. She looks directly into the furious, roaring eyes of the Warlord. The Fanatic\'s Stare remains absolute. She does not gasp for air. She smiles--a slow, terrifying, beatific smile. She whispers through her restricted airway, her voice a mesmerizing, demonic hiss.\n* The Result: Jones, staring into the absolute, unblinking, psychotic ecstasy of a woman who is actively weaponizing her own murder to radicalize a teenager, experiences a profound, agonizing cognitive collapse. The sheer, psychological ruthlessness of the Root Doctor breaks the Warlord\'s nerve. Disgusted and terrified by her lack of self-preservation, Jones releases her throat and stumbles backward. The boy behind her stands up, his eyes locked on Camp with absolute, holy devotion. The choice is verified.',
      },
    ],
  },
  {
    number: '9',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'THE RAGS OF THE EARTH, BONE HARDWARE, RED CLAY & ACORNS',
    objective:
      'Only now, after the internal reality of the Shamanic Rooting, the Prophetic Whisper, and the esoteric obsession with Sorel are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare her absolute, jarring, aggressive commitment to the archaic, mystical reality of the swamp, hiding the brilliant psychological manipulator within the rags.',
    cards: [
      {
        title: 'THE SILHOUETTE (THE RAGS OF THE EARTH)',
        content:
          'She completely rejects modern, tailored clothing or synthetic fabrics. She wears heavy, layered, archaic garments. Long, flowing skirts made of raw, un-dyed cotton or stained burlap. A heavy, hand-woven shawl draped over her relaxed shoulders. The clothing is completely un-restrictive, allowing for the Hypnotic Sway, creating a silhouette that looks like a moving piece of the forest floor.',
        subtext: 'Garments: Raw Un-Dyed Cotton / Burlap Weave / Hand-Woven Fringe',
      },
      {
        title: 'THE HARDWARE (THE ARTIFACTS OF MYTH)',
        content:
          'She carries no cell phone or modern tools. She wears heavy, jarring necklaces made of polished bone, rusted iron keys, and dried alligator scutes. Her hands are adorned with crude, heavy copper rings.',
        subtext: 'Relics: Alligator Scutes / Rusted Iron Keys / Beaten Copper Bands',
      },
      {
        title: 'THE GROOMING (CLAY & TOBACCO)',
        content:
          'She is always barefoot, the soles of her feet calloused and stained permanently red from the clay. Her hair is long, silver, and wild, hanging freely around her face. Her skin is deeply lined, carrying the heavy, exhausted bags under her eyes of a woman who carries the weight of the basin\'s ghosts. Her lips and teeth are slightly stained dark brown from chewing raw tobacco.',
        subtext: 'Grooming: Red Clay Soles / Wild Silver Tresses / Raw Tobacco Stains',
      },
      {
        title: 'THE OLFACTORY REALITY (OPEN GRAVE PROFILE)',
        content:
          'The actor must project the distinct, heavy, suffocating scent profile of the character. Camp Indians does not smell of perfume, sweat, or modern soap. She smells overwhelmingly of sharp, acrid sulfur, curing tobacco leaves, damp graveyard dirt, crushed pine needles, and the heavy, sweet scent of burning sage. She smells like a campfire built on an open grave.',
        subtext: 'Olfactory Signature: Sulfur / Curing Tobacco / Graveyard Soil / White Sage',
      },
    ],
    details: [
      {
        label: 'AESTHETIC IMPERATIVE',
        content:
          'Every external detail screams of a woman who has aggressively, violently insulated herself within the most lethal, high-stakes, archaic environment possible, using the bones, the dirt, and the smoke to justify her complete alienation from the sterile, logical horror of the modern world.',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE ONGOING CRUCIBLE: ADINCE LOUVIN (054) & TOTAL STRUCTURAL COLLAPSE',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Camp Indians, the ultimate crucible is not a violent confrontation with a warlord, a PR executive, or a Marxist--she has the psychological and mystical armor to hypnotize all of them. Her crucible is an encounter with an entity who can see entirely through her massive, insulated, Sorelian architecture and expose the terrified, lonely, desperately hopeless woman hiding behind the bones.',
    quote:
      'There is no holy war here, sister. There is no purifying fire. This bag of dirt, your hexes, your prophecies... they aren\'t the weapons of a prophet. They are the spiritual correspondence of an absolute, paralyzing, suffocating despair. You lie to these broken boys and you send them into the fire because you are so profoundly, unspeakably terrified of the fact that you know the swamp is already dead. You know the magic isn\'t real. You know the corporations won. You feed these children to the machine because you would rather watch them burn to death in a beautiful lie than sit in the dark and admit that you are just a helpless, grieving old woman who couldn\'t save the earth. You aren\'t igniting a revolution, child. You are just a desperately lonely, shivering ghost, murdering the youth of this county to distract yourself from your own loss of faith.',
    alert:
      'CATASTROPHIC PSYCHOLOGICAL DISSOLUTION // THE SWEDENBORGIAN VOID EXPOSURE:\nThe actor playing Camp must allow the Shamanic Rooting and the Fanatic\'s Stare to experience a total, catastrophic structural collapse.\nIf Camp simply sneers, spits tobacco, and walks out, the performance is dead. The scene fails.\nThe actor must let the unshakeable, relaxed, flowing spine slowly, involuntarily cave inward under an astronomical, existential weight. The hypnotic, unblinking eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady, ringed hands tremble violently as they reach up, not to strike the mystic, but to frantically, desperately clutch at her own chest, as if her lungs have just collapsed.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE (ADINCE LOUVIN, 054)',
        content:
          'What happens when Camp Indians, the Architect of Insurrection, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nCamp, driven by a rare, agonizing moment of spiritual terror after watching one of her radicalized, "bulletproof" boys die screaming in a futile attack on a corporate pipeline, visits the railway substation of The Crucible. She brings Adince the bloody, torn leather "war-root" the boy was clutching when he died. She drops it on the anvil. She demands that Adince appraise its spiritual failure. Camp expects Adince to marvel at the deep, terrifying, mystical energy of the root. She wants the mystic to confirm that the boy\'s death was a holy necessity, validating her belief that her violent, mythological war is saving the soul of the basin.\n\nBut Adince Louvin does not flinch from the bloody leather or the fanatic stare. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the layered cotton, past the bone necklaces, past the theory of Georges Sorel, straight through the bloody war-root, and into Camp\'s eyes.\n\nThe actor playing Camp must allow her entire, massive, insulated, shamanic fortress to be systematically, utterly obliterated in this beat.\n\nAdince does not look at the Root Doctor with awe or anger. She looks at her with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses the copper-ringed hands entirely, and gently rests her bare, warm palm directly over the bloody leather bag. She tells her the terrifying, clinical truth.',
      },
      {
        label: 'THE MOMENT OF COLLAPSE & THE SHATTERED MYTH',
        content:
          'For the first time in her existence, Camp must look at another human being and realize that her entire philosophy is a lie. The Mobilizing Myth is an illusion. The holy violence is just a bandage over a gaping, infected wound of profound, inescapable hopelessness.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the resonant, smoky alto of a prophet, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving her completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, emotional reality. She stumbles backward, abandoning the bloody war-root on the anvil, fleeing the substation not as a triumphant architect of the apocalypse, but as a shattered, weeping old woman who has finally realized that all the magic and all the fire in the world cannot wash the blood of those boys off her hands.',
      },
      {
        label: 'CONCLUSION // THE NEVER-FINISHED PROTOCOL',
        content:
          'The character is never finished. Camp Indians remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken mystic sitting in a dark, tilted cabin, staring at a bag of dirt, desperately trying to weave a spell so she never has to face the terrifying, beautiful silence of the truth.',
      },
    ],
  },
];
