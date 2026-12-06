import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '013',
  code: 'DOSSIER 0013',
  role: 'THE SINKER-CYPRESS PIRATE / BEHAVIORAL ECONOMIST',
  department: 'BLACKWATER RIVER CHANNELS // JET BOAT COCKPIT & HIGH-PRESSURE HYDRAULIC LOGGING',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 013',
  status: 'STATUS: ACTIVE EXTRACTION // SYSTEM 2 STASIS // SILENCED JET BOAT SLED RUN',
  name: 'MASSIMO MOORRI',
  title: '013: MASSIMO MOORRI',
  subtitle:
    'THE SINKER-CYPRESS PIRATE / BEHAVIORAL ECONOMIST | PHILOSOPHY: DANIEL KAHNEMAN (BEHAVIORAL ECONOMICS & SYSTEM 1 VS. SYSTEM 2)',
  systemId: 'KAHNEMAN-013-MOORRI-SYSTEM2',
  subJurisdiction: 'WIREGRASS BASIN // DEEP RIVER BLACKWATER CHANNELS // 4% STATISTICAL BLIND SPOTS',
  threatToBiology:
    'BEHAVIORAL COGNITIVE HACKING, LOSS AVERSION PARALYSIS & SYSTEM 2 PREDATION',
  threatToBiologyDetails: {
    summary:
      'The systematic manipulation of human System 1 cognitive shortcuts (availability bias, anchoring, confirmation traps, and hyperbolic loss aversion) to extract millions in sovereign natural resources while rendering regulatory enforcers and cartel adversaries psychologically incapable of kinetic intervention.',
    dimensions: [
      {
        vector: 'INSTITUTIONAL: EXPLOITING REGULATORY SYSTEM 1 HEURISTICS',
        altheusserianConcept: 'Prospect Theory & The Decoy Heuristic (Daniel Kahneman)',
        content:
          'Exploiting the cognitive depletion and confirmation bias of corrupt bureaucrats like Light Becker. By deliberately planting amateur poaching decoys upriver, Massimo triggers predictable dopamine rewards, securing undisturbed four-hour extraction windows for high-value timber.',
      },
      {
        vector: 'MATERIAL: HIGH-TECH INVISIBLE HYDRAULIC EXTRACTION',
        altheusserianConcept: 'Fluid-Dampened Sinker Logging & Neoprene Insulation',
        content:
          'Recovering 200-year-old virgin sinker cypress worth $40,000+ per log using silenced jet boats and fluid-dampened 12V hydraulic winches. Encased in Kevlar-reinforced neoprene drysuits, he operates in freezing blackwater channels completely insulated from the natural hazards of the swamp.',
      },
      {
        vector: 'PSYCHOLOGICAL: THE ALGORITHMIC ARMOR OF TERROR',
        altheusserianConcept: 'Pathological Rationality as Trauma Response',
        content:
          'Massimo\'s obsession with System 2 calculation is a defensive fortress against the terrifying chaos of human existence. By reducing all people to variables and heuristics, he insulates himself against the vulnerability of spontaneous emotion, living as a shivering ghost inside a rubber suit.',
      },
    ],
  },
  operativeFunction:
    'Sinker-Cypress Extraction, Risk-Probability Matrix Navigation, Anchoring Price Warfare, Heuristic Decoy Deployment',
  apparatusAlignment:
    'Daniel Kahneman (Thinking, Fast and Slow & Prospect Theory) // System 1 vs. System 2 // Algorithmic Sled Logistics',
  pathologicalDefense:
    'The System 2 Stasis, The Actuarial Stare & The Algorithmic Whisper Masking Terror of Human Chaos and Irrelevance',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'HEART RATE REGULATION',
    value: '48 BPM (METRONOMIC)',
    subtext: 'Total suppression of biological fight-or-flight mammalian startle reflex',
    status: 'nominal',
  },
  {
    label: 'COGNITIVE PROCESSING',
    value: '99.4% SYSTEM 2',
    subtext: 'Slow, deliberate analytical processing overriding System 1 heuristics',
    status: 'active',
  },
  {
    label: 'WATER TEMPERATURE',
    value: '41 degF BLACKWATER',
    subtext: 'Kevlar-reinforced matte neoprene drysuit & thermal barrier',
    status: 'alert',
  },
  {
    label: 'SYSTEM 1 PANIC BIAS',
    value: '0.000 (PURGED)',
    subtext: 'Adrenaline treated as toxic software glitch requiring manual purge',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'SYSTEM2_STASIS',
    state: 'UNBLINKING',
    protocol: 'Total suppression of mammalian startle reflex; pure analytical observation eliminating kinetic waste.',
    active: true,
  },
  {
    token: 'ANCHORING_EFFECT',
    state: 'WEAPONIZED',
    protocol: 'Setting fabricated extreme initial price anchors to exploit counterparties\' subconscious cognitive valuation.',
    active: true,
  },
  {
    token: 'LOSS_AVERSION_PARALYSIS',
    state: 'ACTIVE',
    protocol: 'Weaponizing Prospect Theory: inflicting threat of guaranteed financial loss to induce total bureaucratic paralysis.',
    active: true,
  },
  {
    token: 'AVAILABILITY_HEURISTIC',
    state: 'ACTIVE',
    protocol: 'Leaving amateur signs upriver to exploit recent memory bias and guarantee 4-hour extraction windows.',
    active: true,
  },
  {
    token: 'COGNITIVE_DEPLETION_EXPLOIT',
    state: 'WEAPONIZED',
    protocol: 'Operating at 3:00 AM when enforcement blood sugar and vigilance crash into predictable blind spots.',
    active: true,
  },
  {
    token: 'SINKER_CYPRESS_EXTRACTION',
    state: 'ROARING',
    protocol: 'Extracting 3-ton 200-year-old virgin timber under fluid-dampened hydraulic tension below acoustic detection.',
    active: true,
  },
  {
    token: 'ACTUARIAL_STARE',
    state: 'UNBLINKING',
    protocol: 'Stripping ocular expression of mammalian warmth to categorize scene partner behavior into predictable biases.',
    active: true,
  },
  {
    token: 'ALGORITHMIC_WHISPER',
    state: 'ACTIVE',
    protocol: 'Flat, crisp, modulated low-volume monotone draining adrenaline from standoffs with statistical certainty.',
    active: true,
  },
  {
    token: 'BLIND_SPOT_NAVIGATION',
    state: 'ACTIVE',
    protocol: 'Harvesting logs from microscopic jurisdictional fringes where territorial detection falls under 4%.',
    active: true,
  },
  {
    token: 'MYSTIC_CATALYST_VOID',
    state: 'CRITICAL',
    protocol: 'Catastrophic structural failure when confronted by Adince Louvin (054) revealing rationality as trauma armor.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'Zap Applebrooke',
    role: 'The PR Architect / Civic Titan',
    recordId: '004',
    quote:
      'Massimo understands high-end architectural provenance. He\'s difficult, and his pricing model is rigid, but Throttle-Lock\'s executive boardroom requires authentic virgin grain. I let him think he sets the baseline, but volume is always on my terms.',
  },
  {
    name: 'Snake Crotch',
    role: 'Ursine Gator-Matron',
    recordId: '042',
    quote:
      'He don\'t make no ripple in the slough. Don\'t smell like no hunter, neither--smells like cold rubber and battery grease. He takes logs right off the line where my gators sleep, right in that 4% dead zone. One day his little light-box is gonna drop in the soup, and the mud don\'t do no arithmetic.',
  },
  {
    name: 'Light Becker',
    role: 'Corrupt DNR Ranger',
    recordId: '013',
    quote:
      'Moorri\'s just a scared poacher with a fancy rubber suit. Takes five hundred cash every run, never gives me lip, never runs his motor loud. Easiest toll on the river--as long as he stays in his lane, I let him pull his logs.',
  },
  {
    name: 'Carly Marbles',
    role: 'Architect of the Mob',
    recordId: '020',
    quote:
      'A boring, risk-averse coward staring at a glowing screen while real commerce happens in the dirt. He threw a string of firecrackers in a dumpster and fled like an accountant. He has no stomach for the collective heat of the crowd.',
  },
  {
    name: 'Adince Louvin',
    role: 'Mystic Structural Engineer',
    recordId: '054',
    quote:
      'There is no rational actor here, Massimo. There is no perfect algorithm. This tablet, this drysuit, your spreadsheets... they aren\'t the armor of an economist. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of the unknown.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'Given Circumstances',
    tag: 'BLACKWATER CHANNELS // NEOPRENE INSULATION & TABLET ALGORITHMS',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and environmental reality. The actor must entirely discard the modern instinct to rely on "gut feelings" or "intuition." To Massimo, intuition is the exact mechanism that gets a man killed.',
    incidentFile: 'LOGISTICAL CONSTRAINTS // SINKER-CYPRESS EXTRACTION',
    alert:
      'MOORRI-EXTRACTION-013: Operating in pitch-black, freezing currents of deep river channels (steeped-tea opacity). Heavy-duty 12-volt hydraulic winches mounted to silenced jet boat. High-lumen red-lens telemetry. 4% statistical margin protocol active.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Massimo operates deep in the blackwater river channels of the basin, using modified, silenced jet boats equipped with heavy-duty, 12-volt hydraulic winches.\n* He steals "sinker cypress"--200-year-old, perfectly preserved virgin timber that is so dense with sap it sinks to the riverbed. He sells these massive logs to elite coastal architects for astronomical sums.\n* The physical environment is lethal. The water is freezing, zero-visibility, and filled with submerged snags, alligators, and deadly currents.\n* He does not wear denim or camouflage. He wears high-end, black neoprene drysuits and thermal base layers, physically insulating himself from the biological horrors of the river.\n* His primary weapon is not a firearm; it is a ruggedized, waterproof tablet computer mounted to the console of his boat, constantly running localized algorithms predicting law enforcement movements and market fluctuations.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Massimo believes that "luck" is a pathetic, System 1 illusion invented by men who are too lazy to do the math. Every outcome in the universe is a probability that can be calculated.\n* He believes that the wardens, the cops, and the locals are essentially biological automatons. Because they rely on instinct, fear, and fatigue, their movements are mathematically predictable.\n* He believes in Kahneman\'s Prospect Theory. He knows that humans feel the pain of a loss twice as intensely as the pleasure of an equivalent gain. Therefore, inflicting the threat of a guaranteed financial loss is infinitely more paralyzing than inflicting physical pain.\n* He believes that his own emotions--fear, greed, pride--are cognitive biases that must be ruthlessly, manually overridden by System 2 analysis. He polices his own mind like a warden.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HIM',
        content:
          '* Zap Applebrooke (004): The PR Architect buys the sinker cypress for Throttle-Lock boardrooms. Zap believes he is manipulating Massimo, completely unaware that Massimo is aggressively anchoring the price and exploiting Zap\'s own corporate ego.\n* Snake Crotch (042): The Ursine Gator-Matron does not understand his tablet, but she knows he is the only thief in the basin who never trips her physical alarms. He steals from the microscopic, 4% statistical blind spots of her territory.\n* Light Becker (13): The corrupt DNR Ranger thinks Massimo is a frightened, compliant poacher who pays his bribes on time. Becker is entirely blind to the fact that Massimo is using the bribe as a psychological decoy to extract fifty times its value.\n* Carly Marbles: The Architect of the Mob views Massimo as a boring, risk-averse coward, entirely missing the genius of his invisible logistics.',
      },
    ],
    cards: [
      {
        title: 'THE ENGINE: THE AGONIZING GAP',
        content:
          'Massimo believes he is the ultimate, rational, System 2 apex operator--a man who has entirely conquered the chaos of the natural world through behavioral economics and statistical perfection. The reality--the tragic, profoundly buried gap the actor must navigate--is that his obsession with System 2 is a massive, crippling trauma response. Massimo is absolutely, pathologically terrified of the unpredictable, chaotic, violent reality of the human condition.',
        subtext: 'Subtext: Rationality is just a highly sophisticated form of hiding.',
      },
      {
        title: 'THE FREEZING SCREEN OF AVOIDANCE',
        content:
          'He reduces people to predictable heuristics and spreadsheets because if he ever admitted that human beings are capable of spontaneous, irrational, un-modelable acts of grace, horror, or love, his entire psychological armor would shatter. He sits in the freezing dark, staring at a glowing screen, because it is the only way he can control the overwhelming panic of being alive. His rationality is just a highly sophisticated form of hiding.',
        subtext: 'Subtext: An actuary hiding from the biological terror of existence.',
      },
    ],
  },
  {
    number: '02',
    title: 'Want, Obstacle, Relationship',
    tag: 'TACTICAL EXTRACTION // DECOY HEURISTIC & RAT IN A MAZE',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Kahneman\'s behavioral economics into a specific, high-stakes, actionable beat. The exploitation of cognitive bias cannot be acted abstractly; it must be grounded in tactical, interpersonal domination and immediate logistical extraction.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is 2:00 AM on the edge of a shallow, heavily patrolled slough. Massimo is tracking a massive, $40,000 virgin cypress log buried in the mud. The corrupt DNR Ranger, Light Becker, is scheduled to patrol this exact sector.\n\nIn this exact beat, Massimo wants to execute the Decoy Heuristic and perfectly exploit Becker\'s Confirmation Bias. His objective is not to hide from the Ranger, nor to outrun him. His objective is to deliberately leave obvious, amateurish signs of poaching (crushed palmettos, cheap nylon rope, empty beer cans) in a worthless inlet three miles upriver. He wants to trigger the dopamine hit in Becker\'s System 1 brain, forcing the Ranger to eagerly stake out the empty slough, providing Massimo with a guaranteed, mathematically calculated four-hour window of absolute privacy to run his loud, hydraulic winches in the primary sector.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'The sheer, unpredictable lethality of the physical environment and the risk of a systemic anomaly. What if Becker deviates from his standard patrol pattern due to a random variable (a broken boat motor, a call from dispatch)? The obstacle is maintaining total, slow, deliberate System 2 control while operating heavy, dangerous machinery in the freezing dark, knowing that a single uncalculated variable could result in a twenty-year federal prison sentence.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* From Light Becker (The Bureaucrat): Massimo needs profound, predictable ignorance. He relates to the Ranger not as an authority figure, but as a poorly programmed rat in a maze, desperate for the cheese of a successful bust.\n* From the Sinker Cypress Log: He relates to the 200-year-old timber purely as a mathematical asset. He does not marvel at its history; he calculates its density, its market value, and its extraction friction.\n* From the Waterproof Tablet: He relates to the glowing screen as his central nervous system. It is the only entity in the basin he actually trusts.',
      },
    ],
  },
  {
    number: '03',
    title: 'Personalizing the Circumstances',
    tag: 'SENSORY DETACHMENT // THE COGNITIVE ANCHOR CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views all human passion, intuition, and unpredictability as fatal errors. The actor must completely eradicate the instinct for adrenaline-fueled panic.',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely, physically believed that the human brain was a flawed, easily hackable piece of biological hardware--if I looked at a screaming, armed man and didn\'t see a threat, but only saw a cascade of predictable cognitive biases--how would I breathe?\n\nI would not hyperventilate. I would breathe in a slow, rhythmic, highly conscious, metronomic cadence. I would actively, physically suppress the biological "fight or flight" response, viewing my own adrenaline as a dangerous toxin that must be purged from the system.\n\nIf I knew that threatening a man with violence would trigger his unpredictable survival instinct, but threatening a man with a 15% reduction in his pension would cause him to completely freeze in cognitive paralysis--how would I negotiate? I would not yell. I would not brandish a weapon. I would speak with the cold, absolute certainty of an actuary explaining an insurance premium.\n\nThe physical sensation of this belief is a constant, heavy, pressurized submersion. My body is encased in a thick, insulating layer of neoprene. The chaos of the swamp, the roar of the engines, and the anger of the wardens all strike the surface of the suit and slide off. I am absolutely, terrifyingly cold.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with System 2 processing and the absolute suppression of System 1 panic.\n\n* The Exercise: The "Cognitive Anchor." The actor is placed in a rehearsal room. They are given a highly complex, mathematical logic puzzle (e.g., a difficult Sudoku or a complex knot to untie). Five other actors enter the room. The other actors are instructed to create pure, System 1 chaos: screaming, throwing soft objects, flashing bright lights, and creating sudden, loud noises directly next to the seated actor.\n* The Task: The actor playing Massimo must solve the puzzle without making a single error.\n* The Psychological Condition: The actor must not react to the noise. They must not flinch when a sudden sound occurs. They must train their nervous system to actively process the chaos as "irrelevant data." They must locate the internal sensation of profound, chilling detachment. If their heart rate spikes, they must stop, close their eyes, manually regulate their breathing, and return to the puzzle only when their physiology is flat. When the actor can sit in a room full of screaming people, solve a math problem, and feel absolutely zero emotional resonance, the baseline of the Behavioral Economist is established.',
      },
    ],
  },
  {
    number: '04',
    title: 'Physical Grounding',
    tag: 'INDEPENDENT ACTIVITY // 12V HYDRAULIC WINCH & BLACKWATER',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly physical, and highly technical reality of sinker-cypress piracy, providing a stark physical contrast to the elevated, academic nature of his cognitive theories.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Massimo is standing in the freezing, knee-deep blackwater on the slippery deck of his jet boat in the pitch black of night. He is operating the heavy, 12-volt hydraulic winch to extract a three-ton cypress log from the riverbed.',
      },
      {
        label: 'THE TASK & PHYSICAL CONSTRAINTS',
        content:
          '* The Task: He must manually guide a thick, braided-steel winch cable. He has to monitor the extreme tension on the line, feeling the vibration through his thick neoprene gloves to ensure the cable doesn\'t snap and decapitate him. Simultaneously, he must operate the remote control for the winch with his left hand, while occasionally swiping the waterproof tablet with his elbow to monitor the decibel output of the hydraulic motor to ensure it stays below the detection threshold.\n* The Physical Constraints: The wet neoprene restricts his movement. The air is freezing. The deck is coated in slick, red river-mud. The physical tension of the steel cable is terrifying; if the log shifts in the mud, the boat could instantly capsize.',
      },
      {
        label: 'THE EXECUTION',
        content:
          'The actor must perform this brutal, high-stakes physical task with the effortless, terrifying, unbothered precision of a surgeon operating on a bomb. He does not muscle the cable with frantic, System 1 effort; he uses perfect, locked-out biomechanical leverage. When the winch strains, he does not grunt; he executes a slow, deliberate, mathematical adjustment to the tension. This activity drills the core physical paradox of the character: executing acts of massive, heavy-industrial theft in the freezing mud while maintaining the pristine, analytical focus of a university professor.',
      },
    ],
  },
  {
    number: '05',
    title: 'Discovering Psychology (Never Assigning It)',
    tag: 'BEHAVIORAL STRESS TESTING // THREE ENCOUNTERS & POINT OF VIEW',
    objective:
      'We must test Massimo\'s Kahneman-inspired philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "smart guy." We must force the actor into situations where his behavioral models clash violently with the irrational ideologies of the basin.',
    instances: [
      {
        id: 'inst-1',
        title: 'Instance 1 (The Anchoring of the PR Architect)',
        description:
          'Zap Applebrooke (004), the PR Architect, has arranged a covert meeting with Massimo. Zap wants to purchase a massive, ancient sinker cypress beam to build a pristine, authentic-looking boardroom for Throttle-Lock\'s new headquarters. Zap operates on Bernaysian manipulation, believing he can engineer Massimo\'s desires and lowball the pirate by offering corporate prestige and "consistent volume."\n\n* Expected Behavior: Haggling over the price, acting intimidated by the billionaire, or playing the tough outlaw.\n* Discovered Behavior: A terrifying, cold, profound application of the Anchoring Effect. Massimo does not let Zap make the first offer. The actor\'s body settles into a state of absolute, insulated stillness. Before Zap can speak, Massimo sets his waterproof tablet on the table, displaying a completely fabricated, astronomically high auction bid from a fictitious coastal buyer. He speaks in a flat, clinical tone: "The baseline acquisition cost is ninety thousand dollars, Zap. I understand if your quarterly budget cannot accommodate the variance." The actor must experience genuine, quiet thrill watching Zap\'s System 1 brain panic. By setting an absurd initial anchor, Massimo completely re-wires Zap\'s subconscious valuation of the wood. When Zap "negotiates" the price down to seventy thousand, Massimo agrees with feigned reluctance, discovering the ecstatic joy of forcing the manipulator to happily pay double the market rate while believing he won the negotiation.',
      },
      {
        id: 'inst-2',
        title: 'Instance 2 (The Limit of the Model)',
        description:
          'Snake Crotch (042), the Ursine Gator-Matron, represents the absolute embodiment of System 1--pure, biological, territorial instinct. Massimo has mapped her territory. He knows a $50,000 sinker log is buried right on the edge of her slough.\n\n* Discovered Behavior: Absolute, shivering, rational terror. Massimo does not attempt to outsmart her or negotiate. Confronted with a feral sovereign who does not care about money, loss aversion, or logic, Massimo\'s spreadsheet fails. The actor must execute a sudden, intense physiological constriction. He calculates the exact perimeter of her patrol radius. He steals the timber from the absolute, microscopic edge of her borders where her biological detection rate statistically drops below 4%. He discovers that true, unadulterated, biological sovereignty is the only thing in the universe that actually terrifies him, because a creature that is willing to die for the mud cannot be modeled in an economic formula.',
      },
      {
        id: 'inst-3',
        title: 'Instance 3 (The Herd and the Statistician)',
        description:
          'Carly Marbles, the Architect of the Mob, has created a chaotic, midnight pop-up market that accidentally blocks Massimo\'s primary boat ramp. Carly relies entirely on inducing System 1 panic and groupthink in her crowds.\n\n* Discovered Behavior: Absolute, cosmic, suffocating disgust. Massimo views the screaming, chaotic crowd as a vulgar, noisy, biological failure. He does not yell at them. He does not pull a gun. He simply exploits their herd mentality. The actor executes a clean, minimal action: he tosses a lit string of firecrackers into a metal dumpster three blocks away, mimicking gunfire, and uses a burner phone to broadcast a false police scanner alert on an open radio frequency. He watches the entire crowd scatter in under sixty seconds, driven by sheer, contagious panic. He calmly backs his truck down the cleared ramp, discovering that manipulating a crowd of hundred people requires significantly less energy than moving a single log.',
      },
    ],
    cards: [
      {
        title: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          '"He is sweeping the left bank. He caught a poacher on the left bank three weeks ago. Availability heuristic. His brain is prioritizing recent memories over statistical probability. He is ignoring the deep channel because the deep channel requires effort to scan, and it is 3:00 AM, and his blood sugar is crashing. Cognitive depletion. He is a biological machine running on a failing battery. I am sitting in the 8% shadow. He will not see me. He cannot see me. He is a slave to his own neurochemistry. I am the only consciousness on this river. Just wait. Let the heuristic execute. Let the boat pass."',
        subtext: 'Unvoiced telemetry in silenced cockpit',
      },
      {
        title: 'THE DIVERGENCE LIST (CORE DRAMATIC VULNERABILITY)',
        content:
          '* Massimo believes he operates purely in System 2, entirely immune to cognitive bias. The truth is, his absolute reliance on algorithms and spreadsheets is a massive confirmation bias in itself; he is so obsessed with logic that he ignores the visceral, unquantifiable human elements that drive the basin, leaving him totally unprepared for genuine irrationality.\n* Massimo believes his isolation makes him safe. The truth is, his pathological need for control has made him completely, unspeakably lonely. He relates to human beings as variables because he is terrified of being hurt by them.\n* Massimo believes he is the master of the river. The truth is, if he ever encounters a force that forces him to abandon his tablet and fight for his life purely on instinct (like a sudden mechanical failure or an attack by Snake Crotch), his System 2 architecture will instantly crash, and the terrified, freezing man underneath the neoprene will be brutally exposed.',
        subtext: 'Three systemic fracture planes',
      },
    ],
  },
  {
    number: '06',
    title: 'Deriving the Physical Choice',
    tag: 'BIOMECHANICS // SYSTEM 2 STASIS & ACTUARIAL STARE',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the winching activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is the physical anchor for absolute, calculated, behavioral economics?',
    details: [
      {
        label: 'THE PHYSICAL BASELINE: THE SYSTEM 2 STASIS AND THE ACTUARIAL STARE',
        content:
          'Massimo\'s physical life is defined by extreme, unrelenting, agonizingly curated kinetic conservation. He completely rejects the heavy, grounded, sweat-stained slog of the laborers or the frantic, bouncing energy of the feral swamp dwellers. He moves like a computer rendering a low-polygon environment.\n\n* The Posture (The System 2 Stasis): The actor must center their energy perfectly in the core, eliminating all excess motion. When Massimo sits in the cockpit of his boat or stands on the dock, he does not fidget. He does not shift his weight. He holds his body in a state of absolute, unnatural stillness. He minimizes his physical footprint, acting as a pure observer. Every physical movement requires a cognitive authorization.\n\n* The Gait (The Calibrated Step): When he walks, he does not stomp or swagger. He walks with a smooth, highly calibrated, almost robotic precision. He wears thick-soled, black tactical water boots. He places his feet deliberately, calculating the friction coefficient of the mud before committing his weight.\n\n* The Ocular Reality (The Actuarial Stare): This is the core of the physical choice. Massimo does not use eye contact to connect, empathize, or threaten. He uses it to harvest data. The actor must completely strip their eyes of emotional warmth. When a scene partner is yelling, crying, or threatening him, Massimo watches them with the terrifying, blank, unreadable stare of a security camera. He is visibly categorizing their behavior into predictable biases.\n\n* The Vocal Impediment (The Algorithmic Whisper): He completely eradicates passion, speed, regional accents, or emotional desperation from his voice. He speaks in a flat, crisp, perfectly modulated, low-volume monotone. He does not raise his voice over the noise of the river; he waits for the noise to stop. His phrasing is highly academic, utilizing precise, statistical terminology even in the middle of a life-and-death standoff.',
      },
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'The actor must practice delivering catastrophic, high-stakes dialogue while physically navigating the profound constraint of absolute, System 2 immobility.\n\n* The Drill: The actor must engage in a high-stakes scene with a partner who is holding a weapon, screaming, and threatening to kill them.\n* The Impediment: The actor playing Massimo must absolutely refuse to show the mammalian startle reflex. They must maintain the System 2 Stasis. They must look at the weapon, look at the partner\'s sweating face, and deliver a devastatingly precise, statistical breakdown of the partner\'s probability of success and the guaranteed legal consequences of pulling the trigger. The actor must use the Algorithmic Whisper to completely drain the adrenaline from the room, proving that logic is an impenetrable, sociopathic armor.',
      },
      {
        label: 'THE PORTABILITY CHECK',
        content:
          'Would this still, clinical, whispering, algorithmic physicality work for Dangote Sage (029), the Structural Marxist who is also a man of precise calculation?\n\n* The Test: No. Sage is a bureaucrat. Sage\'s precision is structural and authoritarian. Sage stands with rigid, military right angles, representing the crushing weight of the State. Massimo is an economist and a pirate. Massimo\'s precision is fluid and evasive. Sage wants to lock you in a cage; Massimo wants to hack your brain so you walk into the cage yourself. Sage\'s stillness is a concrete wall; Massimo\'s stillness is a black hole absorbing data. The physical choice is earned because it is uniquely rooted in Kahneman\'s theory of cognitive hacking.',
      },
    ],
  },
  {
    number: '07',
    title: 'Bringing It to Text and Partner',
    tag: 'COLLISION // LOSS AVERSION EXTORTION OF RANGER BECKER',
    objective:
      'We place this still, clinical, algorithmic architecture into direct dramatic collision with its absolute philosophical and mechanical antithesis: the greedy, lazy, instinctual corruption of the county bureaucracy.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER & EXECUTION AS REPETITION',
        content:
          'It is 1:00 AM on a muddy riverbank. Massimo has just winched a massive, $40,000 sinker cypress log onto his specialized flatbed trailer. Light Becker (Note: Michels\' Iron Law of Oligarchy), the corrupt DNR Ranger, steps out of the brush, holding a flashlight and a sidearm. Becker believes he is the smartest man in the woods. Becker uses state bureaucracy to extort the county. He expects Massimo to panic, beg, or offer a massive bribe to keep the log. Becker is operating entirely on System 1 greed and the illusion of authority.\n\nThe actor playing Massimo must never deliver his lines as a frightened poacher, a tough criminal, or a man negotiating for his freedom. He must process Becker\'s corrupt posturing with microscopic, terrifying, analytical precision, treating the Ranger\'s reliance on "bribery" and "the badge" as a pathetic, easily hackable cognitive flaw. When Becker speaks about "confiscating the timber" and "making a deal," Massimo must process his words as predictable data points on a spreadsheet. Every line Massimo delivers must be a chilling, heavy, psychological manipulation utilizing Loss Aversion. He speaks with the patient, terrifying warmth of an auditor finding a lethal error in a tax return.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'For the actor playing Massimo, Light Becker cannot be treated simply as a dangerous cop with a gun.\n\n* The Substitution: The actor must substitute Becker for an incredibly stupid, predictable laboratory rat that has walked into a maze, completely unaware that Massimo designed the maze and placed the cheese exactly where the trap will snap.\n\nWhen Becker shines the flashlight in his face and demands half the value of the log, Massimo does not flinch. He executes the System 2 Stasis, standing perfectly still in the freezing mud, his hands resting easily on his waterproof tablet. He does not offer a bribe. He delivers his manifesto on Prospect Theory.',
      },
    ],
    quote:
      'You are anchoring on the value of the timber, Ranger Becker. You think you have leverage because you have a badge. But you are ignoring the downside risk. If you try to seize this log, I will not fight you. I will walk away. But tomorrow morning, an encrypted file containing geo-tagged photos of every cash bribe you\'ve taken this year will be emailed to the State Inspector General. You are risking a hundred percent of your state pension, your freedom, and your marriage, for a fifty percent chance of fencing a log you don\'t have the logistics to move. The math is catastrophic. Put the gun away, take your standard five-hundred-dollar operational fee, and maintain the equilibrium. Do not let your greed override your survival.',
  },
  {
    number: '08',
    title: 'Verification and Correction',
    tag: 'PRESSURE TEST // AMYGDALA OVERRIDE UNDER 9MM THREAT',
    objective:
      'Nothing built in isolation is proven until it survives physical and psychological contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie panic when the physical reality violently breaches his cognitive perimeter.',
    details: [
      {
        label: 'THE VERIFICATION CHECK & THE FAILURE POINT',
        content:
          'During the confrontation, Light Becker realizes that his authority has been completely mathematically dismantled. Driven to absolute desperation, humiliation, and System 1 panic by the pirate\'s cold extortion, Becker snaps. He executes a sudden, vicious, kinetic movement. He raises the 9mm sidearm, racks the slide, and points it directly at the center of Massimo\'s forehead, his finger tight on the trigger. Becker screams that he doesn\'t care about the file, that he will kill the pirate right here in the mud and throw his tablet in the river.\n\n* Did the physical choice survive? Did the actor maintain the System 2 Stasis? Did he gasp, raise his hands in a frantic block, or scramble for his own weapon?\n* The Failure Point: If the actor playing Massimo flinches, struggles like a brawler, curses, or shows standard human adrenaline and terror of the gun, the entire architecture of the character has collapsed. If he cowers like a normal man trying to survive a shooting, his behavioral economics are a lie.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          'When the gun is drawn, Massimo\'s trauma response must be profoundly psychological, analytical, and terrifyingly cold, masking his internal physical vulnerability with the absolute armor of statistical probability.\n\n* The Physical Rebuild: When the gun is leveled at his head, Massimo\'s muscles must not contract into a defensive, cowering ball. He must instantly go completely, terrifyingly still. He offers zero physical resistance. The actor must lock their cervical spine, keeping their head perfectly still in the glare of the flashlight.\n* The Internal Shift: The gun is a terrifying physical threat, but panic guarantees death. Massimo must override his amygdala. He analyzes Becker\'s micro-expressions. The trembling hand. The sweat. The dilated pupils. Becker does not want to murder a man; Becker wants to regain control.\n* The Execution: The actor must not blink. He looks directly into the furious, terrified eyes of the Ranger. The Actuarial Stare remains absolute. He lowers his voice even further, dropping into the Algorithmic Whisper, forcing Becker to strain to hear him over the river.\n* The Result: Becker, staring into the absolute, unblinking, sociopathic calm of a man who just treated a loaded gun like a bad investment strategy, experiences a profound, agonizing cognitive collapse. The sheer, psychological ruthlessness of the Pirate breaks the Ranger\'s nerve. The logic infects his panic. Becker slowly, shakily lowers the weapon, takes the cash, and retreats into the brush. The choice is verified.',
      },
    ],
    quote:
      'Your hand is shaking, Light. Your heart rate is over one-thirty. You are experiencing amygdala hijack. If you pull that trigger, you cross a threshold you can never un-cross. You don\'t have the psychological architecture for murder. You will leave evidence. You will panic. You have a 95% probability of dying in a federal penitentiary if you fire that weapon. Lower the gun. Take the five hundred dollars. Walk back to your truck. The situation is contained.',
  },
  {
    number: '09',
    title: 'External Details, Last',
    tag: 'SYNTHETIC UTILITY // MATTE NEOPRENE & SILENCED GHOST SLED',
    objective:
      'Only now, after the internal reality of the System 2 Stasis, the Actuarial Stare, and the esoteric obsession with Kahneman are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to sterile, high-tech, waterproof utility, providing a shocking visual contrast to the filthy, rotting swamp.',
    cards: [
      {
        title: 'THE SILHOUETTE (THE NEOPRENE ARMOR)',
        content:
          'He completely rejects denim, camouflage, or traditional rural workwear. He wears a custom, high-end, matte-black neoprene drysuit, reinforced at the knees and elbows with Kevlar panels. The suit is sleek, skin-tight, and utterly functional, creating a silhouette that looks more like a special operations frogman than a lumberjack.',
        subtext: 'Special operations frogman silhouette',
      },
      {
        title: 'THE HARDWARE (THE ANALOG AND DIGITAL ARSENAL)',
        content:
          'He wears a specialized, waterproof tactical vest containing essential survival gear, emergency beacons, and localized GPS spoofers. His primary tool is the heavy, military-grade, waterproof tablet strapped to a chest harness, glowing with red-filtered light to preserve his night vision. He wears a high-lumen, red-lens LED headlamp.',
        subtext: 'Military-grade waterproof tablet on chest harness',
      },
      {
        title: 'THE VEHICLE (THE SILENCED SLED)',
        content:
          'His jet boat is painted in radar-absorbent matte black. The massive hydraulic winches are custom-machined, utilizing silenced, fluid-dampened motors. There is no loud exhaust; the machine is a ghost.',
        subtext: 'Radar-absorbent matte black & silenced hydraulics',
      },
      {
        title: 'GROOMING & OLFACTORY REALITY',
        content:
          'His hair is cut extremely short, purely for utility under a neoprene hood. His face is pale from operating exclusively at night, covered in a thin sheen of cold river water. He wears no cologne or scent that could be tracked by dogs or wardens.\n\nThe actor must project the distinct, jarring, synthetic scent profile of the character. Massimo does not smell of sweat, tobacco, or cheap beer. He smells overwhelmingly of raw, wet neoprene, sharp silicone grease, the metallic tang of cold river water, and the faint, sterile scent of lithium-ion batteries. He smells like a machine designed to survive the deep.',
        subtext: 'Wet neoprene, silicone grease, and lithium-ion scent profile',
      },
    ],
  },
  {
    number: '10',
    title: 'Never Actually Finished (The Catalyst of the Void)',
    tag: 'THE VOID COLLAPSE // ADINCE LOUVIN & CRACKED TABLET',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Massimo Moorri, the ultimate crucible is not a violent confrontation with a corrupt ranger, a PR executive, or a feral mob--he has the behavioral algorithms to paralyze all of them. His crucible is an encounter with an entity who can see entirely through his massive, insulated, Kahneman-inspired architecture and expose the terrified, lonely, desperate man hiding behind the waterproof tablet.',
    incidentFile: 'CATALYST: ADINCE LOUVIN (054) // THE CRUCIBLE RAILWAY SUBSTATION',
    alert:
      'CATALYTIC ANOMALY // THE CRUCIBLE SUBSTATION: Massimo brings a fractured 200-year-old sinker cypress shear to Adince Louvin (054). Expects physics validation; encounters absolute spiritual exposure via Swedenborgian Correspondences. System 2 Stasis crashes catastrophically.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE',
        content:
          'What happens when Massimo Moorri, the Behavioral Economist, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nMassimo, driven by a rare, nagging moment of systemic anomaly after his algorithms fail to predict a massive, freak flood in the basin, visits the railway substation of The Crucible. He brings Adince a fractured, heavy piece of a 200-year-old sinker cypress log that sheared off during a chaotic extraction. He places it on her anvil. He demands that Adince appraise its structural integrity and the physical forces that caused it to break. Massimo expects Adince to marvel at the deep, terrifying, physical tension of the wood. He wants the mystic to validate his physics, confirming that the break was a mere statistical anomaly, validating his belief that the universe can still be measured and controlled.\n\nBut Adince Louvin does not look at the sheared timber. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the black neoprene drysuit, past the glowing tablet, past the theory of Daniel Kahneman, straight through the 200-year-old wood, and into Massimo\'s eyes.\n\nThe actor playing Massimo must allow his entire, massive, frictionless, algorithmic fortress to be systematically, utterly obliterated in this beat.',
      },
      {
        label: 'THE SHATTERING OF THE SYSTEM 2 STASIS',
        content:
          'Adince does not look at the Pirate with awe or anger. She looks at him with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his sterile neoprene gloves entirely, and gently rests her bare, warm palm directly against the screen of his waterproof tablet, pressing it against his chest. She tells him the terrifying, clinical truth.\n\nThe actor playing Massimo must allow the System 2 Stasis and the Actuarial Stare to experience a total, catastrophic structural collapse. If Massimo simply smirks, taps a button on his screen, and walks out, the performance is dead. The scene fails.\n\nThe actor must let the unshakeable, perfectly still posture slowly, involuntarily cave inward under an astronomical, existential weight. The cold, calculating eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady hands tremble violently as they reach up, not to strike the mystic, but to frantically, desperately clutch at his own chest, as if the cold river water has finally breached the seals of his drysuit.\n\nFor the first time in his existence, Massimo must look at another human being and realize that the behavioral model has failed. The spreadsheet is shattered. The terrified human is exposed.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the quiet whisper of a tactician, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, uncalculated emotional reality. He stumbles backward, abandoning the ancient cypress on the anvil, fleeing the substation not as a triumphant apex predator of the river, but as a shattered, weeping ghost who has finally realized that you cannot use an algorithm to solve a broken soul.',
      },
    ],
    quote:
      'There is no rational actor here, Massimo. There is no perfect algorithm. This tablet, this drysuit, your spreadsheets... they aren\'t the armor of an economist. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of the unknown. You hide in the dark and you reduce human beings to numbers because you are so profoundly, unspeakably terrified that if you ever allowed yourself to admit that the world is chaotic, unpredictable, and beautiful, it would break your heart. You measure the river because you are too afraid to just swim in it. You aren\'t a god of the system, child. You are just a desperately lonely, shivering man, hiding inside a rubber suit, terrified that one day you are going to encounter a love, a grief, or a storm that you cannot fit onto a spreadsheet.',
    cards: [
      {
        title: 'THE NEVER-FINISHED TRAGIC APEX',
        content:
          'The character is never finished. Massimo Moorri remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken pirate sitting in a freezing jet boat, staring at a glowing screen in the dark, desperately trying to calculate the odds of his own survival so he never has to face the terrifying, beautiful chaos of just being alive.',
        subtext: 'Wiregrass Basin Archive // Character 013 Hypothesis Open',
      },
    ],
  },
];
