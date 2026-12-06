import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '026',
  code: 'DOSSIER 0026',
  role: 'THE GRIDIRON WARLORD / THE CIVIC SOVEREIGN',
  department: 'COUNTY ATHLETIC COMPLEX // FRIDAY NIGHT CIVIC STADIUM // BOOSTER SHADOW GOVERNMENT',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 026',
  status: 'STATUS: ACTIVE SOVEREIGN // STATE OF EXCEPTION // THE TACTICAL PROWL',
  name: 'THEIDOCIDY JONES',
  title: '026: THEIDOCIDY JONES',
  subtitle:
    'THE GRIDIRON WARLORD / THE CIVIC SOVEREIGN | PHILOSOPHY: CARL SCHMITT (POLITICAL THEOLOGY & THE FRIEND/ENEMY DISTINCTION)',
  systemId: 'SCHMITT-026-JONES-SOVEREIGN',
  subJurisdiction: 'WIREGRASS BASIN // STADIUM GROUND ZERO // COUNTY LINE BOUNDARY',
  threatToBiology:
    'SOVEREIGN EXCEPTION, TOTALITARIAN PARTISAN VIOLENCE & SCOREBOARD REPLACEMENT THEOLOGY',
  threatToBiologyDetails: {
    summary:
      'The systematic conversion of high school athletics into a Schmittian sovereign apparatus where written rules are suspended under the State of Exception, replacing civic law with the existential Friend/Enemy distinction. Backed by county oligarchs who suppress police arrests and mortgage-threaten schoolteachers, Jones systematically orders illegal physical violence to neutralize rival players while breaking 16-year-old boys into unthinking partisan weapons to feed a dying town\'s desperate hallucination of vitality.',
    dimensions: [
      {
        vector: 'POLITICAL THEOLOGY: THE FRIEND/ENEMY DISTINCTION (CARL SCHMITT)',
        altheusserianConcept: 'Existential Negation & Partisan Eradication (1927/1932 Concept)',
        content:
          'To Schmitt, the core of all political life is the Friend/Enemy distinction: an existential dividing line where the enemy represents the total negation of your way of life. The boys from the neighboring county are not competitors or student-athletes; they are the hostile military asset of an enemy state. "Sportsmanship" and "fair play" are discarded as pathetic liberal hypocrisies that weaken the warrior collective.',
      },
      {
        vector: 'SOVEREIGN EXCEPTION: SUSPENSION OF THE RULEBOOK ON THE TURF',
        altheusserianConcept: 'Deciding on the Exception ("Sovereign is he who decides on the exception")',
        content:
          'When victory is jeopardized, Jones executes the Sovereign Exception. He ignores the referee\'s whistle and the athletic rulebook, ordering illegal, career-ending violence (helmet-to-knee strikes, eye-gouging at the bottom of the pile) to neutralize opposing generational talent. The rules apply only in peacetime; on Friday night, the gridiron is total war.',
      },
      {
        vector: 'PSYCHOLOGICAL TRAUMA: SCOREBOARD ANESTHETIC AGAINST ECONOMIC VOID',
        altheusserianConcept: 'The Stadium Spectacle as Defibrillator of a Dead Basin',
        content:
          'Jones\'s totalitarian warlord persona is an agonizing trauma response to the economic and social death of his community. Knowing the timber mills are closed, the aquifer poisoned, and his players destined for poverty, he fights a hyper-violent proxy war on a hundred-yard patch of artificial turf, sacrificing the joints and brains of children to manufacture the temporary hallucination that the town is still strong.',
      },
    ],
  },
  operativeFunction:
    'Tactical Playbook Dictation, Sovereign Exception Signal, Booster Shadow Governance, Partisan Eradication',
  apparatusAlignment:
    'Carl Schmitt (Political Theology & The Concept of the Political) // Friend/Enemy Distinction // Booster-Class Oligarchy',
  pathologicalDefense:
    'The Tactical Prowl, The Sovereign Stare, The Concussive Bark Masking Agonizing Grief and Terror of the Stadium Silence',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'KINETIC TENSION STASIS',
    value: '92 BPM (COILED)',
    subtext: 'Prowling silverback posture; cervical trapezoidal tension locked in permanent war readiness',
    status: 'alert',
  },
  {
    label: 'OCULAR BLINK RATE',
    value: '0.01 BLINKS/MIN',
    subtext: 'The Sovereign Stare: scanning counterparties without mammalian warmth for tactical vulnerabilities',
    status: 'active',
  },
  {
    label: 'SIDELINE PROWL VELOCITY',
    value: '4.8 MPH (COILED STALK)',
    subtext: 'Toe-to-heel prowl maintaining low center of gravity with violent deceleration stops',
    status: 'nominal',
  },
  {
    label: 'UNIVERSAL MORALITY INDEX',
    value: '0.000 (PURGED)',
    subtext: 'Absolute Schmittian distinction: only Us and Them; universal law discarded as suicidal fiction',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'SOVEREIGN_EXCEPTION',
    state: 'SOVEREIGN',
    protocol: 'Suspending rulebook to order career-ending helmet-to-knee strikes on rival assets when state survival demands it.',
    active: true,
  },
  {
    token: 'FRIEND_ENEMY_DISTINCTION',
    state: 'TOTAL',
    protocol: 'Categorizing all human beings strictly as Partisan Brothers or Existential Foes; sportsmanship rejected as liberal disease.',
    active: true,
  },
  {
    token: 'TACTICAL_PROWL',
    state: 'COILED',
    protocol: 'Low center of gravity stalking motion across the sideline with sudden, explosive deceleration to dictate commands.',
    active: true,
  },
  {
    token: 'SOVEREIGN_STARE',
    state: 'UNBLINKING',
    protocol: 'Microscopic blink rate looking through counterparties to locate structural joint and biomechanical vulnerabilities.',
    active: true,
  },
  {
    token: 'CONCUSSIVE_BARK',
    state: 'ROARING',
    protocol: 'Staccato, anvil-striking vocal cadence hoarse from stadium crowds, cutting through civilian hesitation.',
    active: true,
  },
  {
    token: 'BOOSTER_SHADOW_GOVERNMENT',
    state: 'ENTRENCHED',
    protocol: 'Weaponizing county oligarchs to silence police chiefs, intimidate school boards, and erase player felony charges.',
    active: true,
  },
  {
    token: 'INDIVIDUALITY_ERADICATION',
    state: 'WEAPONIZED',
    protocol: 'August crucible practices breaking down 17-year-old boys into a uniform, unthinking partisan weapon.',
    active: true,
  },
  {
    token: 'HEADSET_COMM_WARFARE',
    state: 'ACTIVE',
    protocol: 'Treating sideline play-calling frequency as a secure military communications channel.',
    active: true,
  },
  {
    token: 'SCOREBOARD_HALLUCINATION',
    state: 'CRITICAL',
    protocol: 'Feeding bodies to a hundred-yard turf meat grinder to manufacture temporary illusion of town vitality.',
    active: true,
  },
  {
    token: 'VOID_COLLAPSE',
    state: 'SHATTERED',
    protocol: 'Total structural collapse when confronted by Adince Louvin (054) revealing his cowardice before the dark silence.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'R.C. Spurl',
    role: 'Rogue State Trooper // Universal Moral Law',
    recordId: '005',
    quote:
      'The Rogue State Trooper operates on transcendent, universal moral law. Spurl despises Jones. He views the coach as a corrupt warlord fostering a culture of criminal impunity.',
  },
  {
    name: 'Zap Applebrooke',
    role: 'PR Architect // Bernaysian Manipulation',
    recordId: '004',
    quote:
      'The PR Architect attempts to sponsor the team, wanting to put corporate logos on the jerseys. Zap views football as PR. Jones hates Zap, viewing corporate branding as a desecration of the holy, existential blood spilled on the turf.',
  },
  {
    name: 'Snake Crotch',
    role: 'Ursine Gator-Matron // Biological Sovereign',
    recordId: '042',
    quote:
      'The Ursine Gator-Matron and Jones possess a deep, unspoken respect for one another. She is the sovereign of the biological wilderness; he is the sovereign of the civic state. Both understand that survival requires drawing a line in the dirt and killing whoever crosses it.',
  },
  {
    name: 'Light Becker',
    role: 'The Bureaucratic Predator // Corrupt DNR Ranger',
    recordId: '025',
    quote:
      'The Corrupt Ranger is utilized by Jones as a bureaucratic shield. When Jones wants to build a new training facility over protected wetlands, he leverages his boosters to pay off Becker, completely bypassing environmental law.',
  },
  {
    name: 'Adince Louvin',
    role: 'Mystic Structural Engineer // Doctrine of Correspondences',
    recordId: '054',
    quote:
      'There is no great war here, Theidocidy. There is no sovereign state. This cracked helmet, your playbook, your headset... they aren\'t the weapons of a general. They are the spiritual correspondence of an absolute, paralyzing, suffocating cowardice.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'OBJECTIVE FACTS & STRIPPED RECREATIONAL ILLUSIONS',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and political reality. The actor must entirely discard the modern instinct for "fair play," "mentorship," or "universal rules." To Jones, the referee\'s whistle is a fiction tolerated only until it is no longer useful.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Theidocidy Jones operates entirely out of the massive, multi-million-dollar athletic complex at the center of the county, built with dark-money booster funds while the academic wings of the high school rot with black mold.\n* He runs his August two-a-day practices in hundred-degree heat with a cruelty that borders on the criminal, intentionally pushing boys to the brink of heatstroke. This is his crucible: eradicating their civilian softness to forge absolute loyalty to the sovereign.\n* He is backed by the Booster-Class Oligarchy. If a local police officer attempts to arrest one of Jones\'s star players for assault or DUI, the boosters will ensure the charges vanish, the police chief is threatened with a budget cut, and the victim is paid off or intimidated into silence.\n* When the game is on the line, Jones executes the Sovereign Exception. He ignores the rulebook and quietly signals his players to execute illegal, career-ending physical violence (helmet-to-knee strikes, eye-gouging at the bottom of the pile) to secure victory.\n* He wears a sophisticated tactical headset on the sidelines, treating the play-caller frequency as a secure military communications channel.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Jones believes that universal law and objective morality do not exist. There is only Us and Them. If his quarterback commits a violent crime, subjecting the boy to universal civic law would be an act of treason against the team.\n* He believes that the town is a dying, rotting corpse, and that the sheer, violent spectacle of a Friday night victory is the only defibrillator keeping the collective heart of the county beating.\n* He believes that children are soft, useless, and pathetic until they are broken down and rebuilt as instruments of the State\'s will. Individuality is a cancer that must be excised on the practice field.\n* He believes that the referees, the state athletic association, and the media are liberal hypocrites who rely on his violence for entertainment while pretending to enforce a clean rulebook.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HIM',
        content:
          '* R.C. Spurl (005): The Rogue State Trooper operates on transcendent, universal moral law. Spurl despises Jones. He views the coach as a corrupt warlord fostering a culture of criminal impunity.\n* Zap Applebrooke (004): The PR Architect attempts to sponsor the team, wanting to put corporate logos on the jerseys. Zap views football as PR. Jones hates Zap, viewing corporate branding as a desecration of the holy, existential blood spilled on the turf.\n* Snake Crotch (042): The Ursine Gator-Matron and Jones possess a deep, unspoken respect for one another. She is the sovereign of the biological wilderness; he is the sovereign of the civic state. Both understand that survival requires drawing a line in the dirt and killing whoever crosses it.\n* Light Becker (025): The Corrupt Ranger is utilized by Jones as a bureaucratic shield. When Jones wants to build a new training facility over protected wetlands, he leverages his boosters to pay off Becker, completely bypassing environmental law.',
      },
      {
        label: 'THE GAP (THE ENGINE OF THE CHARACTER)',
        content:
          'Jones believes he is a righteous, invincible general, the ultimate civic father holding the spirit of the town together through sheer, unbending willpower and tactical genius. The reality--the tragic, profoundly buried gap the actor must navigate--is that Jones\'s totalitarian obsession with the scoreboard is a massive, agonizing trauma response to the economic and social death of his community. He knows the timber mills are closed. He knows the aquifer is poisoned. He knows these boys will graduate into a wasteland with zero future, zero hope, and zero dignity. Because he is absolutely powerless to save the town\'s economy, he compensates by fighting a hyper-violent proxy war on a hundred-yard patch of artificial turf. He is feeding the bodies and joints of 16-year-old boys into a meat grinder to manufacture the temporary, hallucinatory illusion that the town is still strong. He plays the Warlord because he is terrified of the silence that will fall over the county when the stadium lights finally go out.',
      },
    ],
  },
  {
    number: '2',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'TACTICAL EXCEPTION & THE NEUTRALIZATION OF THE ENEMY',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Carl Schmitt\'s sovereign exception into a specific, high-stakes, actionable beat. The political theology of the gridiron cannot be acted abstractly; it must be grounded in tactical, interpersonal domination and immediate physical violence.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is the fourth quarter of the regional championship game against the rival county. The opposing team has a generational, highly recruited wide receiver who is single-handedly shredding Jones\'s defense, moving the ball effortlessly. The rival team is on the verge of taking the lead.\nIn this exact beat, Jones wants to execute the Sovereign Exception. His objective is not to call a better zone coverage scheme. He wants to pull his middle linebacker to the sideline, grab the boy by the facemask, and calmly, terrifyingly order him to launch the crown of his helmet directly into the side of the opposing receiver\'s knee after the whistle blows. Jones wants to permanently destroy the enemy\'s asset, end the boy\'s career, and secure the victory by suspending the rules of the game.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'The middle linebacker\'s innate, lingering human morality. The boy is sweating, terrified, and hesitating. The boy argues that it\'s illegal, that he\'ll be ejected, and that he could ruin the other kid\'s life. The obstacle is a human being actively clinging to the liberal illusion of "sportsmanship" and universal empathy, refusing to cross the line into total war.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* From the Linebacker (The Soldier): Jones needs absolute, unthinking, partisan submission. He relates to the boy not as a student, but as an infantryman who is displaying cowardice on the front line.\n* From the Rival Receiver (The Enemy): He relates to the opposing player with absolute, existential zero. The receiver is not a child; he is a hostile military asset that must be neutralized.\n* From the Rulebook (The Law): He relates to the rules of the game as a pathetic, transparent fiction. The rules only apply in peacetime; this is war.',
      },
    ],
  },
  {
    number: '3',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE SOVEREIGN\'S LOCKER ROOM & CRUCIBLE PRE-STORY',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views all human compassion as a fatal weakness, and who experiences victory not as a joy, but as a grim, metabolic necessity. The actor must completely eradicate the instinct to be a "mentor."',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely, physically believed that the mental health and survival of my entire town depended exclusively on what happens on a football field--if a loss meant the town would literally starve and die of despair--how would I look at the referee throwing a yellow flag?\nI would look at him the way a soldier looks at an enemy sniper. The referee is an agent of chaos trying to destroy my people.\nIf I believed that "fairness" was a lie invented by losers, and that the only truth in the universe was power, how would I treat a player who helped an opposing player off the ground? I would view it as high treason. The physical sensation of this belief is a constant, pressurized, tactical coldness. I do not feel the heat of the sun. I do not feel the sweat on my neck. I only see vectors of attack and structural vulnerabilities.\nIf my body was the living embodiment of the State, how would I stand on the sideline? I would not pace nervously. I would stand with the terrifying, absolute stillness of a monument. I am the border wall. Nothing crosses me.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the Friend/Enemy distinction and the eradication of individualism.\n\n* The Exercise: The "Sovereign\'s Locker Room." The actor is placed in a rehearsal room. Five other actors enter the room, dressed as athletes. The actors are instructed to behave like individuals--laughing, stretching, listening to headphones, expressing their unique personalities.\n* The Task: The actor playing Jones must systematically, verbally, and physically strip every ounce of individuality from the room and forge them into a single, terrifying, uniform block of aggression.\n* The Psychological Condition: The actor must not yell like a high school gym teacher. They must project a terrifying, lethal, cold-blooded authority. They must command the actors to stand in perfect lines. If an actor smiles, Jones must invade their physical space and deliver a devastating, whispered psychological breakdown of their weakness. He must force them to verbally declare their hatred for an imaginary enemy until the room hums with a unified, violent, cult-like tension. When the actor can walk into a room of relaxed people and turn them into shivering, compliant weapons using only their presence and their voice, the baseline of the Gridiron Warlord is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'PHYSICAL GROUNDING',
    tag: '3:00 AM FILM-SCRUBBING & THE CLINICAL AUTOPSY',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, obsessive, and highly technical reality of football coaching, providing a stark physical contrast to the elevated, philosophical nature of his political theology.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Jones is sitting in his pitch-black, cinderblock office deep in the bowels of the athletic facility at 3:00 AM. He is reviewing game film on a glowing digital HUD monitor.',
      },
      {
        label: 'THE TASK',
        content:
          'He holds a heavy, mechanical clicker remote. He is meticulously scrubbing back and forth through a single, three-second clip of game footage. He is analyzing the biomechanics of an opposing team\'s offensive line to find a structural weakness. He makes precise, rapid notes on a physical legal pad using a thick Sharpie, diagramming X\'s and O\'s with aggressive, slashing strokes.',
      },
      {
        label: 'THE PHYSICAL CONSTRAINTS',
        content:
          'The room is dark and claustrophobic. The air is thick with the smell of stale sweat, Deep Icy Hot, and wet turf rubber. He is running on three hours of sleep, chewing aggressively on a massive wad of sunflower seeds, spitting the shells into a styrofoam cup with metronomic regularity.',
      },
      {
        label: 'THE EXECUTION',
        content:
          'The actor must perform this obsessive, analytical task with the terrifying, unhurried precision of a drone operator selecting a target. He does not watch the film like a fan; he watches it like an autopsy. When he sees the opposing player\'s knee buckle in the film, he does not wince; he stops the frame, smiles a cold, microscopic smile, and circles the vulnerability on his notepad. This activity drills the core physical paradox of the character: executing acts of brutal, visceral, muddy violence through pristine, cold, calculated, mechanical planning.',
      },
    ],
  },
  {
    number: '5',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'STIMULUS CLASHES, POV WORK & THE DIVERGENCE LIST',
    objective:
      'We must test Jones\'s Schmittian philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "mean coach." We must force the actor into situations where his Sovereign Exception clashes violently with the shifting moral landscapes of the basin.',
    instances: [
      {
        id: 'INSTANCE-01',
        title: 'INSTANCE 1 (THE REJECTION OF THE SPECTACLE): ZAP APPLEBROOKE (004)',
        description:
          'Zap Applebrooke (004), the PR Architect, strides into the coach\'s office wearing his immaculate seersucker suit. Zap operates on Bernaysian manipulation. Zap offers Jones a massive, multi-million-dollar athletic sponsorship. Zap wants to put Glopratchet corporate logos on the team\'s helmets, run television commercials starring the players, and turn the Friday night games into a sanitized, corporate marketing event, promising to make Jones the richest coach in the state.\n\n* Expected Behavior: Accepting the money, haggling for more, or acting like a grateful employee.\n* Discovered Behavior: A terrifying, cold, absolute ideological disgust. Jones does not look at the check. The actor\'s body settles into a state of absolute, predatory rigidity. He looks at Zap\'s white teeth and sees a blasphemer standing in a temple. He does not want the PR. He leans forward, his voice dropping into a lethal, concussive whisper: "You want to put a sticker on my helmets, Zap? You think this is a television show. You think this is entertainment. It isn\'t. When my boys bleed on that turf, they are bleeding for the soil of this county. They are fighting a war you are too much of a coward to fight yourself. You don\'t get to buy their blood to sell your poison sugar-water. Take your check, take your cameras, and get the hell out of my armory." He discovers the ecstatic, righteous joy of completely immunizing his holy war against the commercial Spectacle.',
      },
      {
        id: 'INSTANCE-02',
        title: 'INSTANCE 2 (THE TRUCE OF SOVEREIGNS): SNAKE CROTCH (042)',
        description:
          'Snake Crotch (042), the Ursine Gator-Matron, is walking along the rural highway bordering the high school practice fields. She is dragging a bloody, massive feral hog she just killed. A group of wealthy boosters look at her in disgust, threatening to call the police on the "swamp trash." Jones is standing on the practice tower.\n\n* Discovered Behavior: Absolute, profound, grounding respect. Confronted with the apex biological sovereign of the swamp, Jones feels zero disgust. He recognizes her instantly as a fellow practitioner of the Friend/Enemy distinction. The actor must execute a sharp, physical command, blowing his whistle to silence the boosters. He descends the tower. He walks to the fence line. He does not judge her mud or her blood; he respects her kill. He nods his head once, a slow, solemn acknowledgment of her Nomos. She holds his gaze, nods back, and drags her kill into the brush. He discovers that he respects the feral, violent outlaws of the basin infinitely more than the civilized, soft-handed men who pay his salary.',
      },
      {
        id: 'INSTANCE-03',
        title: 'INSTANCE 3 (THE REJECTION OF UNIVERSAL LAW): R.C. SPURL (005)',
        description:
          'R.C. Spurl (005), the Rogue State Trooper who operates on Carlyle\'s absolute moral law, marches into the locker room holding an arrest warrant. Spurl informs Jones that his star running back brutally assaulted a local mechanic the night before, and Spurl is here to arrest the boy to face divine and legal justice.\n\n* Discovered Behavior: Absolute, cosmic, suffocating defiance. Jones does not step aside. He executes a sudden, towering physical expansion, placing his massive body directly between the lawman and the locker room door. He views Spurl\'s "universal morality" as a pathetic, suicidal fiction. He speaks in a booming, unyielding roar: "You care about right and wrong, Spurl! I care about Us and Them! My boy crossed the line, but he\'s MY boy, and I need him on the field tomorrow night! You think your piece of paper means anything in this building?! I AM THE LAW IN THIS BUILDING! If you try to put cuffs on that boy, the judge who signs your warrants won\'t have a job by Monday morning. Get off my turf!" He discovers that he views transcendent morality as a completely irrational, useless fiction compared to the survival of the partisan collective.',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          'When Jones is standing on the sideline under the glaring halide lights, wearing his tactical headset, watching twenty-two boys violently crash into each other on the fifty-yard line, what is his continuous, unspoken internal voice?\n\n"Hit him. Break his will. They think the referee is in charge. The referee is just a tourist in a striped shirt. I control the tempo. I control the violence. The crowd is screaming, but they don\'t know what they are screaming for. They are screaming because their lives are empty, their bank accounts are drained, and they are terrified of the dark. I am giving them the only victory they will ever taste. If I have to break the knees of every boy on that opposing sideline to keep this town from slitting its own wrists, I will do it. There are no rules. There is only the scoreboard, and the scoreboard is the only god that answers prayers in this basin."',
      },
      {
        label: 'THE DIVERGENCE LIST (STRUCTURAL ENGINE OF VULNERABILITY)',
        content:
          '* Jones believes his Schmittian totalitarianism makes him the savior and father of the town. The truth is, he is a parasite, cannibalizing the physical bodies of the youth to sustain a mass hallucination, ruining their joints and brains for a high school trophy.\n* Jones believes he is immune to the corruption of the oligarchs because he commands the boosters. The truth is, the boosters are using him; the moment he loses three games in a row, the shadow government will discard him with the exact same ruthless efficiency he uses on his injured players.\n* Jones believes he is the master of the field. The truth is, if he ever encounters a force that forces him to actually look at the broken, bleeding children he has destroyed (like a true mystic), his sovereign armor will instantly shatter, and the terrified, grieving man underneath will be brutally exposed.',
      },
    ],
  },
  {
    number: '6',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE TACTICAL PROWL & THE SOVEREIGN STARE',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the film-scrubbing activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is the physical anchor for absolute, calculated, partisan warfare?',
    details: [
      {
        label: 'THE PHYSICAL BASELINE: THE TACTICAL PROWL & SOVEREIGN STARE',
        content:
          'Jones\'s physical life is defined by extreme, unrelenting, agonizingly wound-up kinetic tension. He completely rejects the casual, slumping, loose-limbed swagger of an athlete or the rigid, bureaucratic march of a state official. He moves like a silverback gorilla pacing the perimeter of its enclosure.',
      },
      {
        label: 'THE POSTURE (THE WARLORD\'S ANCHOR)',
        content:
          'The actor must center their energy deep in the chest and the thick muscles of the neck. His shoulders are pulled back and up, creating a massive, imposing, trapezoidal silhouette. When he stands on the sideline, he plants his feet wide. He holds a laminated play-call sheet over his mouth not just to hide his words, but as a physical shield, ensuring his emotions are completely unreadable.',
      },
      {
        label: 'THE GAIT (THE TACTICAL PROWL)',
        content:
          'When he walks, he does not stroll or jog. He prowls. The actor must execute a heavy, stalking, toe-to-heel step, his knees slightly bent, constantly maintaining a low center of gravity. He paces the sideline with a terrifying, rhythmic momentum, suddenly stopping dead in his tracks to issue a command, moving with the violent, unpredictable physics of a coiled spring.',
      },
      {
        label: 'THE OCULAR REALITY (THE SOVEREIGN STARE)',
        content:
          'Jones uses eye contact to strip away the soul. The actor must drastically reduce their blink rate. When someone speaks to him, he does not look at their eyes; he looks through them, scanning them for tactical weaknesses. His eyes are cold, dead, and entirely devoid of mammalian warmth.',
      },
      {
        label: 'THE VOCAL IMPEDIMENT (THE CONCUSSIVE BARK)',
        content:
          'He completely eradicates softness, hesitation, or conversational flow from his voice. He speaks in a loud, booming, concussive bark. He does not request; he dictates. His voice is hoarse from screaming over crowd noise, carrying a permanent, raspy edge. He uses sharp, staccato phrasing, hitting his consonants like a hammer striking an anvil.',
      },
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'The actor must practice delivering catastrophic, life-altering commands while physically navigating the profound constraint of absolute, tactical detachment.\n\n* The Drill: The actor must engage in a high-stakes scene with a partner who is weeping, injured, and begging to be taken out of the "game" because they are in excruciating pain.\n* The Impediment: The actor playing Jones must absolutely refuse to show human empathy. They must maintain the Tactical Prowl. They must look at the injury, look at the partner\'s sweating face, and deliver a devastatingly precise, sociopathic breakdown of why the partner\'s pain is irrelevant to the survival of the State. The actor must use the Concussive Bark to completely overwhelm the partner\'s panic, proving that the sovereign will overrides biological suffering.',
      },
      {
        label: 'THE PORTABILITY CHECK (VS. R.C. SPURL 005)',
        content:
          'Would this pacing, barking, thick-necked, territorial physicality work for R.C. Spurl (005), the Rogue State Trooper who is also a man of absolute authority?\n\n* The Test: No. Spurl is a trooper. Spurl\'s authority is moral and vertical. Spurl stands with a ramrod-straight spine, projecting the heavy, unbending weight of divine law. He marches. Jones is a warlord. Jones\'s authority is partisan and horizontal. Jones prowls, leaning forward, ready to execute violence. Spurl wants you to confess your sins; Jones wants you to break the enemy\'s collarbone. The physical choice is earned because it is uniquely rooted in Schmitt\'s theory of the Friend/Enemy distinction and raw physical conflict.',
      },
    ],
  },
  {
    number: '7',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'THE MIDNIGHT TUNNEL & R.C. SPURL COLLISION',
    objective:
      'We place this pacing, roaring, totalitarian architecture into direct dramatic collision with its absolute philosophical and moral antithesis: the rigid, universal, transcendent law of the Highway Ronin.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER',
        content:
          'It is midnight after a victorious Friday night game. The stadium is empty, the lights humming in the dark. Jones is standing outside the locker room. R.C. Spurl (005), the Rogue State Trooper, marches down the concrete tunnel. Spurl is wearing his campaign hat and his tarnished brass badge. Spurl holds an active arrest warrant for Jones\'s star running back, who committed a brutal, unprovoked assault on a local mechanic earlier in the week. Spurl intends to walk into the locker room, place the boy in handcuffs, and drag him into the universal justice system.',
      },
      {
        label: 'THE EXECUTION AS REPETITION',
        content:
          'The actor playing Jones must never deliver his lines as a defensive, guilty accomplice, nor as a typical arrogant coach. He must process Spurl\'s reliance on "warrants" and "justice" with microscopic, terrifying, sovereign disgust, treating Spurl\'s belief in universal morality as a pathetic, hilarious, deeply insulting threat to his State.\nWhen Spurl speaks about "right and wrong" and "the law," Jones must process his words as the whining of a deluded priest. Every line Jones delivers must be a heavy, crushing, Schmittian rejection of Spurl\'s reality. He speaks with the terrifying, overwhelming volume of a dictator defending his borders.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'For the actor playing Jones, R.C. Spurl cannot be treated simply as a dangerous cop with a gun.\n\n* The Substitution: The actor must substitute Spurl for an arrogant, invading foreign general who has walked into Jones\'s sovereign command tent, waving a piece of paper signed by a dead king, demanding that Jones hand over his best soldier to be executed.\nWhen Spurl attempts to push past him, Jones does not flinch. He executes the Warlord\'s Anchor, planting his massive frame directly in the center of the tunnel, completely blocking the path. He does not reach for a weapon. He uses his physical mass as a barricade. He delivers his manifesto on the Exception at maximum volume, his voice echoing off the concrete: "You care about right and wrong, Spurl! I care about Us and Them! My boy crossed the line, but he\'s MY boy, and I need him on the field! You think your piece of paper means anything in this tunnel?! I am the law in this building! You step through that door, and the booster club will have the judge who signed that warrant fired by sunrise, and they\'ll take your pension with it. Get your universal morality off my turf before I have you physically removed!"',
      },
    ],
  },
  {
    number: '8',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'THE HANDCUFF COLLISION & THE REBUILT ANCHOR',
    objective:
      'Nothing built in isolation is proven until it survives physical and psychological contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie brawling when the legal reality violently breaches his sovereign perimeter.',
    details: [
      {
        label: 'THE VERIFICATION CHECK',
        content:
          'During the confrontation, Spurl realizes that political threats will not work against a fanatic. Driven to absolute, rigid, Carlylean duty by the Warlord\'s corruption, Spurl snaps. He executes a sudden, uncompromising kinetic movement. Spurl draws his heavy steel handcuffs, steps directly into Jones\'s personal space, and violently grabs Jones by the collar of his coaching polo, attempting to physically throw the massive coach out of the way to breach the locker room door.\n\n* Did the physical choice survive? Did the actor maintain the Warlord\'s Anchor? Did he gasp, throw a frantic punch, or scramble backward?\n* The Failure Point: If the actor playing Jones flinches, engages in a frantic, sweaty wrestling match, or shows standard human adrenaline and panic, the entire architecture of the character has collapsed. If he fights like a normal man trying to survive a bar brawl, his sovereign superiority is a lie.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          'When the physical assault occurs, Jones\'s trauma response must be profoundly philosophical, dictatorial, and terrifyingly immovable, masking his internal vulnerability with the absolute armor of the State.\n\n* The Physical Rebuild: When the trooper grabs his shirt, Jones\'s muscles must not contract into a defensive, struggling ball. He must instantly go completely, terrifyingly rigid. He offers zero physical retreat. The actor must lock their cervical spine, leaning their heavy, thick neck directly into Spurl\'s grip, challenging the physical force.\n* The Internal Shift: The physical assault is not a threat; it is the ultimate, pathetic confirmation of the liberal state\'s failure. When the law fails, the cop resorts to thuggery. He feels no fear; he feels absolute, soaring, political vindication.\n* The Execution: The actor must not blink. He looks directly into the furious, righteous eyes of the Trooper. The Sovereign Stare remains absolute. He lowers his voice, dropping from a roar into a lethal, concussive whisper, utilizing the ultimate power of the oligarchy to crush the physical threat: "You put your hands on me, Spurl. Assaulting a school official. You know who sits on my booster board? The District Attorney. The County Commissioner. The bank president who holds the mortgage on your sister\'s house. You don\'t have the juice to arrest me. If you don\'t take your hand off my shirt in three seconds, I will erase your entire bloodline from this county. One. Two."\n* The Result: Spurl, staring into the absolute, unblinking, sociopathic certainty of a man who just weaponized the entire economic infrastructure of the county as a shield, experiences a profound, agonizing cognitive collision. The sheer, psychological ruthlessness of the Warlord breaks the Trooper\'s momentum. Spurl realizes he cannot win a war against the entire shadow government. Disgusted, Spurl releases the shirt and retreats down the tunnel. The choice is verified.',
      },
    ],
  },
  {
    number: '9',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'TACTICAL COACHING SILHOUETTE & OLFACTORY REALITY',
    objective:
      'Only now, after the internal reality of the Tactical Prowl, the Concussive Bark, and the esoteric obsession with Schmitt are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to pristine, militarized athletic authority, providing a shocking visual contrast to the filthy, rotting swamp.',
    details: [
      {
        label: 'WARDROBE AND AESTHETICS',
        content:
          'Theidocidy Jones is a visual provocation--an emblem of high-end, heavily branded, militarized athletic gear radiating the aura of a modern warlord operating in a destitute, crumbling town.',
      },
      {
        label: 'THE SILHOUETTE (THE COACHING ARMOR)',
        content:
          'He completely rejects denim, suits, or traditional workwear. He wears immaculate, sweat-wicking, high-performance athletic gear. A pristine, tight-fitting, team-color polo shirt that highlights his massive, thick-necked, muscular build. Impeccably pressed khaki slacks or high-end athletic shorts. He looks like a man preparing for a combat deployment.',
      },
      {
        label: 'THE HARDWARE (THE SOVEREIGN\'S TOOLS)',
        content:
          'He wears a massive, heavy, state-championship ring that functions visually as a brass knuckle. A silver Fox 40 whistle hangs around his neck like a crucifix. His primary prop is the heavy, black tactical comms headset worn over one ear, constantly connecting him to his coordinators in the booth. He holds a laminated play-call sheet to hide his mouth.',
      },
      {
        label: 'THE FOOTWEAR',
        content:
          'He wears pristine, high-end turf shoes, designed for explosive lateral movement. They are never muddy.',
      },
      {
        label: 'THE GROOMING',
        content:
          'His hair is cut in a severe, high-and-tight military buzzcut. His skin is deeply tanned and weathered from the brutal August sun. His jaw is constantly, aggressively working a massive wad of sunflower seeds or wintergreen chewing tobacco.',
      },
      {
        label: 'THE OLFACTORY REALITY',
        content:
          'The actor must project the distinct, heavy, suffocating scent profile of the character. Jones does not smell of the swamp, diesel, or cheap cologne. He smells overwhelmingly of sharp, eye-watering Deep Icy Hot muscle rub, wintergreen tobacco spit, fresh, synthetic turf rubber, and the heavy, metallic tang of dried sweat. He smells like a locker room preparing for war.',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE ANVIL OF ADINCE LOUVIN (054) & THE COLLAPSE OF SOVEREIGNTY',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Theidocidy Jones, the ultimate crucible is not a violent confrontation with a state trooper, a PR executive, or a rival coach--he has the tactical brilliance and the shadow government to crush all of them. His crucible is an encounter with an entity who can see entirely through his massive, insulated, Schmittian architecture and expose the terrified, grieving, desperately powerless man hiding behind the headset.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE: ENCOUNTER WITH ADINCE LOUVIN (054)',
        content:
          'What happens when Theidocidy Jones, the Gridiron Warlord, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nJones, driven by a rare, agonizing moment of physical vulnerability after a horrific, paralyzing spinal injury occurs to one of his players during a game, visits the railway substation of The Crucible in the dead of night. He brings Adince the shattered, cracked, polycarbonate football helmet of the injured boy. He drops it on her anvil with a heavy, plastic clatter. He demands that Adince appraise its structural failure. Jones expects Adince to marvel at the deep, terrifying, physical force of the collision. He wants the mystic to confirm that the helmet failed because the war is real, validating his belief that the boy\'s sacrifice was a holy, necessary casualty for the survival of the State.\n\nBut Adince Louvin does not flinch from the cracked helmet or the roaring coach. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the pristine polo shirt, past the championship ring, past the theory of Carl Schmitt, straight through the shattered polycarbonate, and into Jones\'s eyes.\n\nThe actor playing Jones must allow his entire, massive, totalitarian, warlord fortress to be systematically, utterly obliterated in this beat.',
      },
      {
        label: 'ADINCE LOUVIN\'S SWEDENBORGIAN REVELATION',
        content:
          'Adince does not look at the Warlord with awe or anger. She looks at him with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his massive, muscular hands entirely, and gently rests her bare, warm palm directly against the cracked crown of the helmet. She tells him the terrifying, clinical truth.\n\nShe speaks in a soft, heartbreaking whisper that cuts through the roar of the stadium crowd in his head like a laser:\n\n"There is no great war here, Theidocidy. There is no sovereign state. This cracked helmet, your playbook, your headset... they aren\'t the weapons of a general. They are the spiritual correspondence of an absolute, paralyzing, suffocating cowardice. You feed these children to a meat grinder, you break their knees and their brains, because you are so profoundly, unspeakably terrified of the silence that will fall when the lights go out. You know the town is dead. You know there is no future for them. You demand their blood on the turf because you think a plastic trophy can hide the fact that you are absolutely powerless to save them from poverty. You aren\'t a god of the gridiron, child. You are just a desperately lonely, grieving man, standing in an empty field, sacrificing children to a scoreboard because you don\'t know how to look a dying town in the eye and tell them the truth."',
      },
      {
        label: 'THE COLLAPSE OF THE WARLORD\'S ANCHOR',
        content:
          'The actor playing Jones must allow the Warlord\'s Anchor and the Sovereign Stare to experience a total, catastrophic structural collapse.\nIf Jones simply sneers, spits tobacco, and walks out, the performance is dead. The scene fails.\nThe actor must let the unshakeable, massive, trapezoidal spine slowly, involuntarily cave inward under an astronomical, existential weight. The cold, dead, tactical eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady, calloused hands tremble violently as they reach up, not to push the mystic away, but to frantically, desperately clutch at his own chest, as if his heart has just suffered a massive, lethal blindside hit.\n\nFor the first time in his existence, Jones must look at another human being and realize that his entire philosophy is a lie. The Friend/Enemy distinction is an illusion. The holy war is just a bandage over a gaping, infected wound of profound economic and social despair.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the concussive bark of a coach, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, emotional reality. He stumbles backward, abandoning the shattered helmet on her table, fleeing the substation not as a triumphant apex predator of the stadium, but as a shattered, weeping ghost who has finally realized that all the violence and all the victories in the world cannot resurrect a dead town.',
      },
      {
        label: 'THE TRAGIC SYNTHESIS (NEVER FINISHED)',
        content:
          'The character is never finished. Theidocidy Jones remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken dictator standing under the halide lights, staring at a patch of artificial turf, desperately trying to call the perfect play so he never has to face the terrifying, beautiful silence of his own empty soul.',
      },
    ],
  },
];
