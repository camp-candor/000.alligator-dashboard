import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '024',
  code: 'DOSSIER 0024',
  role: 'THE MIDNIGHT HUCKSTER / ARCHITECT OF THE MOB',
  department: 'TRAVELING MIDNIGHT MARKET // FLEET OF BOX TRUCKS // NOCTURNAL CONTAGION CELL',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 024',
  status: 'STATUS: ACTIVE GUERRILLA EXTRACTION // THE HYPNOTIC CADENCE // PRE-RATIONAL HERD CONTAGION',
  name: 'CARLY MARBLES',
  title: '024: CARLY MARBLES',
  subtitle:
    'THE MIDNIGHT HUCKSTER / ARCHITECT OF THE MOB | PHILOSOPHY: GUSTAVE LE BON (THE PSYCHOLOGY OF THE CROWD)',
  systemId: 'LEBON-024-MARBLES-MOB-HUCKSTER',
  subJurisdiction: 'WIREGRASS BASIN // ABANDONED WALMART LOTS & DRY RIVERBEDS // MIDNIGHT MARKET CORRIDOR',
  threatToBiology:
    'GUSTAVE LE BON CROWD PSYCHOLOGY, SENSORY-OVERLOAD CONTAGION & ENGINEERED MOB PREDATION',
  threatToBiologyDetails: {
    summary:
      'Operationalizing Gustave Le Bon\'s 1895 treatise The Crowd: A Study of the Popular Mind to systematically dismantle individual rationality in favor of a primitive, reactive "collective mind." Deploying aggressive sensory overload, strobing halogen glare, deafening diesel generators, low-frequency bass, and planted shills on truck tailgates between midnight and 4:00 AM to induce acute prefrontal cortex bypass, engineering violent bidding frenzies and weaponizing mob fury against state and corporate authority.',
    dimensions: [
      {
        vector: 'LE BON\'S CROWD REGRESSION & THE COLLECTIVE MIND (GUSTAVE LE BON, 1895)',
        altheusserianConcept: 'Dissolution of Conscious Personality into Instinctual Herd',
        content:
          'Le Bon proved that the moment human beings gather in a mass, their conscious, rational personalities evaporate. They form a "collective mind"--a single, primitive organism driven entirely by emotion, instinct, and contagion. In a crowd, the intellectual capacity of a brilliant scientist instantaneously degrades to that of a feral, reactive child. The crowd cannot process nuance or logic; it only responds to absolute affirmations, bold images, relentless repetition, and magnetic prestige.',
      },
      {
        vector: 'NOCTURNAL SENSORY-OVERLOAD & THE SEED OF CONTAGION',
        altheusserianConcept: 'Prefrontal Cortex Override & Artificial Scarcity Panic',
        content:
          'Operating exclusively between midnight and 4:00 AM under conditions of physical exhaustion and darkness, Carly deploys strobing halogen work lights, rattling 220V diesel generators, and chest-vibrating low-frequency bass. She introduces planted shills to ignite the contagion of desperation, triggering immediate loss aversion and panic that compels exhausted workers to hand over cash for stripped copper, counterfeit Glopratchet, and broken pumps.',
      },
      {
        vector: 'THE EXISTENTIAL TRAUMA GAP: THE SUFFOCATING VOID BEHIND THE NOISE',
        altheusserianConcept: 'Pathological Terror of Solitude & Narcotic Mob Adulation',
        content:
          'Carly\'s predatory ringmaster swagger is an elaborate psychological armor masking an agonizing inner vacuum. Terrified of the silence and possessing zero sense of self in isolation, she is a mirror that only reflects light when a fire burns before it. She whips the mob into hysteria not merely for profit, but as an addict seeking the acoustic narcotic of a hundred men screaming her name to drown out her broken heart.',
      },
    ],
  },
  operativeFunction:
    'Nocturnal Crowd Engineering, Guerrilla Midnight Market Extraction, Contagion Initiation, Sensory-Overload Hypnosis, Mob Rage Mobilization',
  apparatusAlignment:
    'Gustave Le Bon (The Crowd: A Study of the Popular Mind, 1895) // Pre-Rational Herd Psychology // Nocturnal Guerrilla Commerce',
  pathologicalDefense:
    'The Carnival Prowl, The Ringmaster\'s Lean, The Hypnotic Cadence Masking Suffocating Emptiness and Absolute Terror of Solitude',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'VOCAL CADENCE TEMPO',
    value: '185 WPM (HYPNOTIC PATTER)',
    subtext: 'Livestock auctioneer mixed with Pentecostal preacher; zero conversational hesitation',
    status: 'alert',
  },
  {
    label: 'OCULAR HORIZON SCAN',
    value: '88 SWEEPS/MIN (MACRO GAZE)',
    subtext: 'The Predator\'s Scan: sweeping horizon, tracking paid shills and spotting weak links',
    status: 'active',
  },
  {
    label: 'KINETIC METRONOME BPM',
    value: '140 BPM (CARNIVAL PROWL)',
    subtext: 'Energy centered in upper chest; relentless bouncing, pacing steps disorienting optic nerves',
    status: 'nominal',
  },
  {
    label: 'INDIVIDUAL LOGIC INDEX',
    value: '0.000 (PURGED)',
    subtext: 'Prefrontal cortex bypass; treating logic and data as useless illusions in the face of contagion',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'LEBON_COLLECTIVE_MIND',
    state: 'WEAPONIZED',
    protocol: 'Dismantling individual rationality into a single primitive, reactive organism driven by raw emotion.',
    active: true,
  },
  {
    token: 'CARNIVAL_PROWL',
    state: 'ACTIVE',
    protocol: 'Relentless kinetic pacing and bouncing metronome steps across truck tailgates to keep audience eyes disoriented.',
    active: true,
  },
  {
    token: 'HYPNOTIC_CADENCE',
    state: 'DEAFENING',
    protocol: 'Booming, breathless auctioneer patter converting all statements to rapid, absolute commands and affirmations.',
    active: true,
  },
  {
    token: 'RINGMASTER_LEAN',
    state: 'COILED',
    protocol: 'Aggressive forward posture invading audience perimeter while using sweeping arms to direct collective focus.',
    active: true,
  },
  {
    token: 'PREDATOR_SCAN',
    state: 'UNBLINKING',
    protocol: 'Rapid ocular macro-sweeps bypassing individual intimacy to hunt psychological weak links and coordinate shills.',
    active: true,
  },
  {
    token: 'SENSORY_OVERLOAD_GRID',
    state: 'ACTIVE',
    protocol: 'Strobing halogen work lights, sputtering diesel generators, and chest-vibrating bass disrupting clear thought.',
    active: true,
  },
  {
    token: 'SHILL_CONTAGION_SEED',
    state: 'WEAPONIZED',
    protocol: 'Planted locals in the crowd initiating bidding wars, manufactured awe, and collective loss-aversion panic.',
    active: true,
  },
  {
    token: 'MOB_RAGE_DEFLECTION',
    state: 'REACTIVE',
    protocol: 'Redirecting crowd frenzy into a weaponized wall against approaching state troopers and bureaucratic regulators.',
    active: true,
  },
  {
    token: 'TRAUMA_MASK_NOISE',
    state: 'CRITICAL',
    protocol: 'Stoking deafening nocturnal adulation to drown out the suffocating void and panic of being left alone in silence.',
    active: true,
  },
  {
    token: 'SWEDENBORGIAN_VOID_COLLAPSE',
    state: 'SHATTERED',
    protocol: 'Total structural collapse when Adince Louvin (054) exposes the megaphone as a mask of suffocating terror.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'Zap Applebrooke',
    role: 'PR Architect // Bernaysian Manipulation',
    recordId: '004',
    quote:
      'The PR Architect manipulates the masses remotely, through billboards and algorithms. Zap views Carly as a vulgar, chaotic, filthy grifter disrupting his clean economic extraction.',
  },
  {
    name: 'R.C. Spurl',
    role: 'Rogue State Trooper // Absolute Moral Order',
    recordId: '005',
    quote:
      'The Rogue State Trooper believes in individual moral heroism. To Spurl, Carly is a demonic force who strips away the moral agency of the locals, turning them into a base, animalistic swarm.',
  },
  {
    name: 'Camp Indians',
    role: 'The Root Doctor // Sorelian Insurrection',
    recordId: '010',
    quote:
      'The Root Doctor uses Sorelian myth to inspire holy, purifying violence. Camp views Carly\'s manipulation as a cheap, profane, commercial parlor trick that insults the true power of the irrational.',
  },
  {
    name: 'Catharsis Gale',
    role: 'Jukebox Guerrilla // Situationist Critique',
    recordId: '021',
    quote:
      'The Jukebox Guerrilla pours drinks to wake the workers up from the corporate trance. Catharsis views Carly as a bottom-feeder who preys on the psychological exhaustion of the basin to induce an even deeper, more pathetic trance.',
  },
  {
    name: 'Light Becker',
    role: 'Corrupt DNR Ranger // Iron Law of Oligarchy',
    recordId: '025',
    quote:
      'Becker pulled his 4x4 into the market to extort her with state authority; Carly leaped onto his hood, screamed into her megaphone that the tax man had come to take their fuel, and watched the mob rock his truck and smash his headlights.',
  },
  {
    name: 'Adince Louvin',
    role: 'Mystic Structural Engineer // Doctrine of Correspondences',
    recordId: '054',
    quote:
      'There is no great ringmaster here, Carly. There is no master of the crowd. This melted plastic, your strobe lights, your screaming... they aren\'t the tools of a leader. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of the silence.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE NOCTURNAL MARKET, OBJECTIVE FACTS & LE BONIAN INTERNAL REALITY',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and environmental reality. The actor must entirely discard the modern instinct for "logic," "fairness," or "one-on-one connection." To Carly, an individual conversation is a waste of breath.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Carly does not stay in one place long enough to get taxed. She operates a mobile, guerrilla market out of a fleet of battered, unmarked box trucks.\n* She exclusively operates her markets between midnight and 4:00 AM. She knows the darkness, the physical exhaustion of the laborers, and the sensory deprivation of the night make the human brain infinitely more susceptible to hypnotic suggestion and contagion.\n* She uses aggressive, sensory-overload mechanics: cheap, strobing halogen work lights hooked to sputtering diesel generators, and heavy, repetitive, low-frequency bass music that physically vibrates the chest cavities of her audience, disrupting their ability to think clearly.\n* She employs a network of "shills"--broken locals on her payroll who blend into the crowd to initiate bidding wars, fake awe, or instigate physical aggression when required.\n* She sells high-demand, low-quality trash: counterfeit cans of Glopratchet filled with cheap caffeine powder and battery acid, fried circuit boards, and stripped copper wire.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Carly believes that the "individual" is a fragile, temporary illusion. The only true state of humanity is the herd, and the herd is desperately begging to be led by someone loud enough to command it.\n* She believes that facts, data, and logic are utterly useless. A crowd cannot comprehend a statistic; they can only comprehend a story, a scapegoat, or a promise of salvation.\n* She believes that anonymity breeds invincibility. When she whips the crowd into a frenzy, she knows they will physically tear a sheriff\'s deputy to pieces because they feel no personal responsibility for the violence of the mob.\n* She believes she is the ultimate untouchable sovereign, because she rides the tiger of public frenzy while the corporate elites hide in their offices.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HER',
        content:
          '* Zap Applebrooke (004): The PR Architect manipulates the masses remotely, through billboards and algorithms. Zap views Carly as a vulgar, chaotic, filthy grifter disrupting his clean economic extraction.\n* R.C. Spurl (005): The Rogue State Trooper believes in individual moral heroism. To Spurl, Carly is a demonic force who strips away the moral agency of the locals, turning them into a base, animalistic swarm.\n* Camp Indians (010): The Root Doctor uses Sorelian myth to inspire holy, purifying violence. Camp views Carly\'s manipulation as a cheap, profane, commercial parlor trick that insults the true power of the irrational.\n* Catharsis Gale (021): The Jukebox Guerrilla pours drinks to wake the workers up from the corporate trance. Catharsis views Carly as a bottom-feeder who preys on the psychological exhaustion of the basin to induce an even deeper, more pathetic trance.',
      },
      {
        label: 'THE GAP (THE ENGINE OF THE CHARACTER)',
        content:
          'Carly believes she is the brilliant, untouchable Ringmaster, the master manipulator who can play the population of the basin like a cheap fiddle and walk away rich. The reality--the tragic, profoundly buried gap the actor must navigate--is that Carly Marbles is absolutely, pathologically terrified of being alone. She does not engineer the crowd just to make money; she engineers the crowd because she suffers from a crushing, suffocating void of personal identity. When she is standing alone in a quiet room, she feels like she does not exist. She is a mirror that only reflects light when there is a fire in front of it. She whips the crowd into a frenzy because the roaring, screaming, deafening adulation of the mob is the only thing that fills the agonizing silence in her own head. She is not the master of the crowd; she is its most desperate, hopeless addict.',
      },
    ],
  },
  {
    number: '2',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'THE 2:00 AM PARKING LOT BIDDING FRENZY & BYPASSING SYSTEM 2 THINKING',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Le Bon\'s crowd psychology into a specific, high-stakes, actionable beat. The manipulation of the collective mind cannot be acted abstractly; it must be grounded in tactical, interpersonal domination and immediate, frenzied extraction.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is 2:00 AM in a cracked, weed-choked asphalt parking lot. Carly is standing on the lowered hydraulic tailgate of her box truck, bathed in strobing halogen light, holding a heavy, battered megaphone. She is holding up a rusted, completely worthless commercial water-filtration pump.\nIn this exact beat, Carly wants to engineer an artificial, violent bidding frenzy. Her objective is not to explain the mechanics of the pump to a logical buyer. Her objective is to use rhythmic vocal cadence, absolute affirmation, and her planted shills to ignite the contagion of desperation. She wants to bypass the prefrontal cortex of the fifty exhausted men standing in the mud, causing them to physically fight each other to hand her a thousand dollars in crumpled cash for a piece of garbage they do not need.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'The presence of a lone, rational mechanic in the front row. The mechanic is sober, awake, and recognizes that the pump is missing its internal impellers. He is raising his voice, trying to point out the logical, mechanical flaws to the men around him, acting as a grounding rod for System 2 thinking, threatening to break the hypnotic spell of the crowd before the contagion can take root.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* From the Crowd: Carly needs absolute, mindless, drooling devotion and surrender. She relates to the crowd not as a group of people, but as a single, massive, breathing, primitive beast that she is riding with a choke-chain.\n* From the Rational Mechanic: She relates to the man of logic with profound, targeted hostility. He is an infection, a virus trying to cure her beast, and he must be immediately isolated and destroyed.\n* From the Megaphone: She relates to the plastic bullhorn as a holy scepter. It is the instrument that artificially elevates her voice to the level of a god, drowning out individual dissent.',
      },
    ],
  },
  {
    number: '3',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE "MAGIC IF" & THE HYPNOTIC AUCTION CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a woman who views human logic as a pathetic illusion, and who experiences the roar of a mob as a physical narcotic. The actor must completely eradicate the instinct for quiet, intimate connection.',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely, physically believed that a man\'s intelligence drops fifty IQ points the second he stands shoulder-to-shoulder with his neighbors--if I looked at a crowd and saw a single, giant, easily frightened toddler--how would I speak to them?\nI would not use complex sentences. I would use bold, explosive, rhythmic, repetitive statements. I would not ask for their opinion; I would dictate their reality with absolute, terrifying certainty.\nIf I knew that the only way to feel safe, powerful, and alive was to feel the acoustic, physical vibration of fifty men screaming my name in agreement, what would I do to get it? I would do anything. The physical sensation of this belief is a constant, soaring, adrenaline-fueled high when the crowd is roaring, followed by a crushing, desperate, shivering withdrawal when the lot empties. I am a junkie, and the crowd\'s hysteria is the needle.\nIf I believed that truth was irrelevant, and that contagion was the only law of physics, how would I handle a skeptic? I would not debate him. I would turn the beast against him. I would make the crowd hate him, so they do my violence for me.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the weaponization of rhythm, affirmation, and crowd contagion.\n\n* The Exercise: The "Hypnotic Auction." The actor is placed in a rehearsal room. They stand on a chair or table. Ten other actors are in the room, instructed to be bored, tired, skeptical, and entirely uninterested in the object the standing actor is holding (a mundane prop, like a broken pencil).\n* The Task: The actor playing Carly must incite a screaming, physical bidding war over the broken pencil using only rhythmic vocal cadence, relentless repetition, and absolute affirmation, without ever using logic to explain why the pencil is valuable.\n* The Psychological Condition: The actor must not stop talking. They must establish a pulsing, evangelical, auctioneer rhythm. They must use sweeping gestures. They must assign a plant (a shill) to suddenly shout a bid, and then immediately exploit that energy, feeding it back to the crowd, creating an escalating loop of urgency. When the actor can make a room full of bored people scream and climb over each other for a broken pencil simply because they are caught in the sonic slipstream of her voice, the baseline of the Architect of the Mob is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'PHYSICAL GROUNDING',
    tag: 'THE INDEPENDENT ACTIVITY: SPLICING 220V INDUSTRIAL POWER IN THE MUD',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, unglamorous, filthy, and high-voltage reality of a traveling carny, providing a stark physical contrast to the invisible, psychological nature of her crowd manipulation.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Carly is standing ankle-deep in the freezing, red-clay mud of a dry riverbed at 11:30 PM. She is physically hot-wiring her pop-up market\'s sensory-overload grid to a massive, stolen, rusted diesel generator.\n\n* The Task: She must strip the thick, black rubber insulation off a heavy-gauge 220-volt industrial power cable using a dull pocketknife. She must manually splice the raw, frayed copper wire directly to the rusted, vibrating terminals of the running generator, securing the lethal connection with nothing but cheap electrical tape, all to power a massive rig of strobing halogen work lights and a PA system.\n* The Physical Constraints: The generator is deafening and vibrating violently. The mud is slick and freezing. If her wet hands touch the bare copper while grounded in the mud, the 220-volt current will instantly, lethally electrocute her. She must perform this delicate, lethal splice in the dark, using a flashlight clamped in her teeth.\n* The Execution: The actor must perform this horrific, high-stakes physical task with the effortless, terrifying, unbothered speed of a feral survivor. She does not flinch at the sparks. She strips the wire with vicious, efficient pulls of the knife. She wraps the tape with blinding speed. This activity drills the core physical paradox of the character: executing acts of raw, filthy, highly dangerous blue-collar electrical work in the mud as the necessary foundation to build her invisible, psychological empire of light and sound.',
      },
    ],
  },
  {
    number: '5',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'PARTNER COLLISIONS, POINT-OF-VIEW WORK & THE DIVERGENCE LIST',
    objective:
      'We must test Carly\'s Le Bon-inspired philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "carnival barker." We must force the actor into situations where her mastery of the mob clashes violently with the shifting moral and corporate landscapes of the basin.',
    instances: [
      {
        id: 'INST-01',
        title: 'Instance 1 (The Direct vs. The Remote): Zap Applebrooke (004)',
        description:
          'Zap Applebrooke, the PR Architect, arrives in his pearl-white Denali offering a briefcase of crisp cash to buy out her market. Carly refuses with feral swagger and profound contempt, tapping his seersucker suit with a grease-stained finger: "You think you run these people, Zap, because you put a billboard on the highway and bought a judge. You don\'t run them. You manage them from a desk. You don\'t know what they smell like when they sweat. You don\'t know how fast their hearts beat when the lights go down. I am in the mud with the beast, Zap. I have my hands on the reins. You can\'t buy me out, because your money doesn\'t make the crowd roar. Take your briefcase back to the country club before I point a microphone at your truck and let my boys tear it down to the axles."',
      },
      {
        id: 'INST-02',
        title: 'Instance 2 (The Cheap Trick vs. The Sacred Myth): Camp Indians (010)',
        description:
          'Camp Indians confronts Carly behind the box trucks for spray-painting Creek hoodoo symbols onto cheap plastic trinkets sold as $50 amulets, threatening an insurrectionist hex. Carly experiences absolute, cosmic, suffocating irritation at a con artist being lectured by a true believer: "You take yourself too seriously, old woman. You want them to die for a ghost; I just want them to buy a plastic keychain. We\'re both selling them a story to make them feel brave in the dark. Don\'t preach to me about the sacred. The only magic in this county is what a man is willing to pay for when he\'s scared."',
      },
      {
        id: 'INST-03',
        title: 'Instance 3 (The Exploitation of the Bureaucrat): Light Becker (025)',
        description:
          'Light Becker, the Corrupt DNR Ranger, arrives in his state 4x4 demanding a massive extortion bribe to overlook stolen generators and unpermitted crowds. Carly leaps onto his hood, lifts her megaphone, and unleashes an explosive, affirming lie to the crowd: "THEY SENT THE TAX MAN TO STEAL YOUR GENERATORS! HE\'S HERE TO TAKE THE FUEL RIGHT OUT OF YOUR TANKS! ARE WE GOING TO LET THE ATLANTA SUITS FREEZE US OUT IN THE DARK?!" The crowd instantly regresses into a snarling mob, rocking the truck and smashing the headlights, forcing Becker to flee in reverse.',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          '"Look at them. One man alone is a genius. He budgets his money, he loves his wife, he fixes his roof. But put fifty of them in the mud together, turn up the bass, and they are just a single, giant, drooling worm. They don\'t have brains anymore. They only have nerve endings. They are so desperate to feel something, so desperate to be part of a victory, that they will throw their rent money at me just to hear me scream their name over the speakers. It\'s pathetic. It\'s beautiful. As long as I keep talking, they are mine. I am the brain of the worm. If I stop talking, they will wake up, they will realize they are starving, and they will kill me. Keep the rhythm. Keep the lights flashing. Never let them think."',
      },
      {
        label: 'THE DIVERGENCE LIST',
        content:
          '* Carly believes her Le Bonian manipulation makes her the untouchable, brilliant master of the basin. The truth is, she is completely dependent on the mob. Her entire identity is a reflection of their frenzy; without them, she is a terrified, lonely ghost with no actual home or human connection.\n* Carly believes she controls the crowd entirely. The truth is, the crowd is a feral beast. She is just riding the tiger, and if her megaphone ever cuts out or she loses the rhythm, the mob\'s contagious violence will instantly turn inward and tear her to pieces.\n* Carly believes she is immune to the illusions of the world. The truth is, if she ever encounters a force that refuses to join the crowd, refuses to be hypnotized, and forces her to exist in total, agonizing silence (like a true mystic or a man of absolute moral law), her chaotic armor will instantly shatter, and the terrified, empty girl underneath the neon windbreaker will be brutally exposed.',
      },
    ],
  },
  {
    number: '6',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE CARNIVAL PROWL, THE RINGMASTER\'S LEAN & THE HYPNOTIC CADENCE',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the generator-splicing activity to isolate the biomechanical architecture of the character. How does a woman walk, sit, and breathe when her body is the physical, throbbing anchor for the hypnotic manipulation of a massive, feral crowd?',
    cards: [
      {
        title: 'THE POSTURE (THE RINGMASTER\'S LEAN)',
        content:
          'Center energy high in the chest and the balls of the feet. Perpetually leaning forward, aggressively invading the space of her audience. Sweeping, highly visible arm gestures directing the physical attention of hundreds of watching eyes. Zero internal retreat.',
      },
      {
        title: 'THE GAIT (THE CARNIVAL PROWL)',
        content:
          'Pacing across the tailgate or mud with a relentless, rhythmic, bouncing step like a metronome set to a high BPM. Weaving back and forth so the crowd\'s eyes never rest on a static target, keeping optic nerves continuously engaged and disoriented.',
      },
      {
        title: 'THE OCULAR REALITY (THE PREDATOR\'S SCAN)',
        content:
          'Eradicates one-on-one eye contact in favor of the "macro gaze." Sweeping back and forth across the horizon of scene partners, hunting specifically for the "weak link" to infect or signalling her paid shills scattered throughout the throng.',
      },
      {
        title: 'THE VOCAL IMPEDIMENT (THE HYPNOTIC CADENCE)',
        content:
          'Loud, booming, highly rhythmic singsong cadence--the breathless patter of a livestock auctioneer mixed with a Pentecostal preacher. Rapid breathing in microscopic gaps between explosive affirmations. Zero question marks; every line is a command.',
      },
    ],
    details: [
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'The actor must practice delivering manipulative, hypnotic dialogue while physically navigating the constraint of absolute, rhythmic, kinetic output.\n* The Drill: The actor engages in a high-stakes scene with a partner who is angry, logical, and attempting to quietly explain why they will not comply.\n* The Impediment: The actor playing Carly must absolutely refuse to stop moving or lower volume. She maintains the Carnival Prowl, completely ignores the partner\'s facts, and uses the Hypnotic Cadence to loudly, rhythmically, and repetitively re-frame logic as cowardice or stupidity, physically circling them with sheer acoustic and kinetic pressure.',
      },
      {
        label: 'THE PORTABILITY CHECK (VS. CATHARSIS GALE 021)',
        content:
          'Would this bouncing, prowling, rhythmic, booming physicality work for Catharsis Gale (021), the Jukebox Guerrilla who also manipulates the mood of a room?\nNo. Catharsis is a Situationist critic whose stillness is clinical and granite, looking through you like an x-ray machine from behind a bar. Carly Marbles is a Le Bonian Ringmaster whose energy is kinetic and hypnotic, bouncing and screaming through a megaphone. Catharsis wants to turn off the music so you see the ugly truth; Carly wants to turn up the bass so you buy the beautiful lie.',
      },
    ],
  },
  {
    number: '7',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'NOCTURNAL COLLISION WITH R.C. SPURL (005) & THE THEATER PROJECTIONIST SUBSTITUTION',
    objective:
      'We place this prowling, rhythmic, hypnotic architecture into direct dramatic collision with its absolute philosophical and moral antithesis: the rigid, individual, universal moral law of the Highway Ronin.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER (3:00 AM IN THE DIRT LOT)',
        content:
          'At 3:00 AM, Carly\'s pop-up market is at peak frenzy. R.C. Spurl (005), the Rogue State Trooper, drives his decommissioned cruiser into the lot, flooding the tailgate with stark, blinding LED takedown spotlights. Spurl steps out wearing his campaign hat and tarnished brass badge, representing absolute individual moral order, intending to arrest Carly and break the hypnotic spell.',
      },
      {
        label: 'THE EXECUTION AS REPETITION',
        content:
          'The actor playing Carly must never deliver lines as a frightened criminal or an ordinary angry thug. She processes Spurl\'s reliance on "moral law" with microscopic, predatory precision, treating his rigid spine as an easily destroyed monolith. Every line is delivered not at Spurl, but THROUGH Spurl to the crowd, using Le Bonian affirmation to instantly re-frame the solitary hero as the enemy of the collective.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'The actor must substitute Spurl for a man who has just walked into a dark movie theater and thrown a bucket of ice water onto the projector, ruining the film everyone was desperate to watch. Carly is the furious theater owner, inciting the audience to rip the man apart for breaking the spell.',
      },
    ],
    quote:
      'LOOK AT HIM, BOYS! THE GHOST COP! HE DOESN\'T HAVE A BADGE, HE DOESN\'T HAVE A JURISDICTION, BUT HE WANTS TO TELL YOU HOW TO SPEND YOUR MONEY! HE WANTS TO SHUT OFF THE LIGHTS! HE WANTS YOU TO GO BACK TO YOUR EMPTY TRAILERS AND STARE AT THE WALL! ARE WE GOING TO LET ONE OLD MAN IN A FAKE HAT TELL THE WIREGRASS WHEN IT\'S TIME TO GO TO BED?!',
  },
  {
    number: '8',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'THE BATON SHATTER, FAILURE POINT & FLUID LIQUID RETREAT',
    objective:
      'Nothing built in isolation is proven until it survives physical and psychological contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie brawling when the moral reality violently refuses to break.',
    details: [
      {
        label: 'THE VERIFICATION CHECK (SPURL SMASHES THE HALOGEN STROBE)',
        content:
          'Spurl steps directly onto the bumper of the box truck and violently smashes the heavy halogen strobe light with his wooden riot baton. The blinding flashing stops. The trance is physically broken. Spurl turns his icy moral stare onto Carly, raising the baton to drag her off the truck.',
      },
      {
        label: 'THE FAILURE POINT',
        content:
          'If the actor flinches, screams in panic, pulls a knife, or tries to wrestle Spurl with standard adrenaline, the architecture has collapsed. If she fights hand-to-hand, she is just a brawler who has abandoned the superiority of the Architect of the Mob.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          '* The Physical Rebuild: Carly does not contract into a defensive stance; she goes completely fluid, offering zero physical resistance, executing a rapid, evasive retreat backward into the mass of bodies.\n* The Internal Shift: Spurl is an unshakeable physical threat she cannot fight alone. She uses the body of the worm to crush him, redirecting the broken trance into absolute, blind rage through Loss Aversion.\n* The Execution: She raises her megaphone, pitching her voice into a shrieking, engineered panic:\n"HE\'S ARRESTING ME! HE\'S TAKING THE GLOPRATCHET! HE\'S TAKING YOUR GENERATORS! GET HIM OFF MY TRUCK! DON\'T LET HIM TAKE IT!"\n* The Result: Injected with loss aversion, fifty men swarm the truck and drag Spurl into the mud while Carly slips into the driver\'s cab of the lead truck to flee.',
      },
    ],
  },
  {
    number: '9',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'NEON ARMOR, CARNIVAL RIG, CHEMICAL BLEACH-BLONDE & OZONE SCENT PROFILE',
    objective:
      'Only now, after the internal reality of the Carnival Prowl, the Hypnotic Cadence, and the esoteric obsession with Le Bon are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare her absolute, jarring, aggressive commitment to loud, cheap, neon-lit, hyper-commercial spectacle, providing a shocking visual contrast to the muted, rusting rot of the swamp.',
    cards: [
      {
        title: 'THE SILHOUETTE (THE NEON ARMOR)',
        content:
          'Oversized vintage 1990s nylon windbreaker in blinding, iridescent neon colors (hot pink, electric blue, hazard yellow) that catch the strobes against the black sky. Tight utilitarian black tank top underneath.',
      },
      {
        title: 'THE HARDWARE (THE CARNIVAL RIG)',
        content:
          'Heavy black tactical nylon chest harness stuffed with thick wads of crumpled cash, counterfeit Glopratchet twist-tops, and spare batteries. Wireless headset mic taped to cheek; battered red-and-white plastic megaphone slung on dirty canvas strap.',
      },
      {
        title: 'THE FOOTWEAR',
        content:
          'Heavy waterproof steel-toed tactical boots splattered with red clay mud. Ready to sprint over broken glass and wet clay at a moment\'s notice.',
      },
      {
        title: 'THE GROOMING & OLFACTORY PROFILE',
        content:
          'Harsh chemical bleach-blonde hair pulled back in a severe, messy ponytail; sweat-smeared theatrical makeup with thick black eyeliner and bright lipstick. Scent: sharp electrical ozone from sputtering generators, heavy diesel exhaust, burning halogens, and cloying cheap vanilla drugstore perfume.',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE CRUCIBLE SUBSTATION, ADINCE LOUVIN (054) & TOTAL STRUCTURAL COLLAPSE',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Carly Marbles, the ultimate crucible is not a violent confrontation with a state trooper, a PR executive, or a rival mystic--she has the psychological manipulation and the feral mob to overwhelm all of them. Her crucible is an encounter with an entity who refuses to join the crowd, refuses to be hypnotized, and exposes the terrified, desperately empty, silent void hiding behind the megaphone.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE AT THE RAILWAY SUBSTATION',
        content:
          'Following a raid by federal marshals that disperses her market and leaves her completely alone in a silent dirt lot, Carly visits the railway substation of The Crucible. She brings Adince Louvin (054), the mystic structural engineer, the heavy, melted, burnt-out voice coil of her favorite plastic megaphone. She drops it on the anvil, demanding Adince appraise its electrical failure, expecting the mystic to validate that her voice was too powerful for the plastic.',
      },
      {
        label: 'THE SWEDENBORGIAN CLINICAL APPRAISAL',
        content:
          'Adince Louvin puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the neon windbreaker, the headset mic, and Gustave Le Bon, straight through the melted megaphone coil and into Carly\'s eyes. She reaches out and gently rests her bare, warm palm directly against Carly\'s throat, right where the vocal cords rest.',
      },
      {
        label: 'THE CATASTROPHIC COLLAPSE OF THE CARNIVAL PROWL',
        content:
          'The actor playing Carly must allow the Carnival Prowl and the Hypnotic Cadence to experience a total, catastrophic structural collapse. The unshakeable bouncing posture caves inward. The predatory scanning eyes widen and lock onto Adince in suffocating panic. The gesturing hands tremble violently and clutch at her own throat as if the silence physically choked her. An involuntary, pathetic, breathless gasp gives way to a quiet, broken, shuddering, wet sob. She stumbles backward, abandoning the melted megaphone on the anvil, fleeing as a shattered weeping ghost who has realized that all the noise and neon in the world cannot hide a woman from her own soul.',
      },
    ],
    alert:
      'OPERATIONAL ALERT // THE SENSORY CRUCIBLE:\nCarly Marbles remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken ringmaster standing in an empty parking lot, staring at a dead generator, desperately trying to start the music so she never has to face the terrifying, beautiful silence of being alone.',
    quote:
      'There is no great ringmaster here, Carly. There is no master of the crowd. This melted plastic, your strobe lights, your screaming... they aren\'t the tools of a leader. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of the silence. You whip these broken men into a frenzy and you drown them in noise because you are so profoundly, unspeakably terrified of the fact that if the lot ever went quiet, you would cease to exist. You feed on their screaming because you have absolutely nothing inside yourself. You aren\'t riding the tiger, child. You are just a desperately lonely, empty little girl, standing in the mud, screaming into a plastic tube so you don\'t have to listen to the agonizing sound of your own broken heart.',
  },
];
