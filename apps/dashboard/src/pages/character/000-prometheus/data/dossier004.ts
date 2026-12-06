import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '004',
  code: 'DOSSIER 0004',
  role: 'THE CIVIC TITAN / THE PR ARCHITECT',
  department: 'PINE HOLLOW COUNTRY CLUB // REGIONAL HOSPITAL AUTHORITY BOARD',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 004',
  status: 'STATUS: ACTIVE OLIGARCH // BERNAYSIAN CONSENT ENGINEER // GLOPRATCHET PROPRIETOR',
  name: 'ZAP APPLEBROOKE',
  title: '004: ZAP APPLEBROOKE',
  subtitle:
    'THE CIVIC TITAN / THE PR ARCHITECT | PHILOSOPHY: EDWARD BERNAYS (THE ENGINEERING OF CONSENT)',
  systemId: 'CIVIC-TITAN-BERNAYS-004-PR-ENGINE',
  subJurisdiction: 'WIREGRASS BASIN // PINE HOLLOW VERANDAH & GLOPRATCHET CANNING FACILITY',
  threatToBiology: 'BERNAYSIAN CHEMICAL EXTRACTION, AQUIFER DRAWDOWN & ADMINISTRATIVE LIQUIDATION',
  threatToBiologyDetails: {
    summary:
      'A terrifying, frictionless engine of Bernaysian consent engineering that weaponizes a photogenic smile, an addictive neuro-stimulant tonic, industrial aquifer depletion, and compounded UCC-1 fixture filings to quietly liquidate human autonomy and poison county biology.',
    dimensions: [
      {
        vector: 'BERNAYSIAN CHEMICAL WARFARE',
        altheusserianConcept: 'Glopratchet Formulation & Neurological Subjugation (Edward Bernays)',
        content:
          'Glopratchet is canned in a former poultry-processing facility on the county line, officially marketed as an "All-Shift High-Endurance Botanical Supplement." In reality, the formula contains proprietary synthetic pseudo-ephedrine analogs, high-dose guarana, and a grey-market neuro-stimulant chemical imported in bulk drums disguised as agricultural pesticide surfactants. It locks the worker\'s jaw, dilates pupils, and allows 36 straight hours of manual labor in 90-degree humidity without sensing heat exhaustion. Addicted laborers suffer yellowing eye whites from liver strain, citric acid dental decay, 115 BPM resting heart rates, chronic kidney stones in corrugated outhouses, chemical dysphoria, and four-day paralyzing withdrawal.',
      },
      {
        vector: 'AQUIFER DRAWDOWN & ARTIFICIAL WATER MONOPOLY',
        altheusserianConcept: 'Industrial Turbine Siphoning & Water Table Asphyxiation',
        content:
          'Zap\'s bottling plant utilizes massive, high-draw three-phase industrial turbine pumps that drop the local aquifer water table by twenty feet. This causes private shallow wells across the county to suck up orange sulfur silt, air-lock their pump impellers, and burn out the electric motors of local farmers. Having destroyed the private water supply, Zap\'s subsidiaries truck in and sell municipal tap water back to the very families whose wells he sabotaged, creating a closed extraction loop.',
      },
      {
        vector: 'PREDATORY UCC-1 LIQUIDATION & LOGISTICS COVER',
        altheusserianConcept: 'Compounded Fixture Filings & Secret Precursor Smuggling Corridors',
        content:
          'Zap targets his adversaries--specifically The Solitary Pilot (020)--using notarized Uniform Commercial Code (UCC-1) fixture filings filed at the county probate court, tied to ancient debts compounding at 18% statutory interest to legally foreclose on barns, dirt, and aircraft without firing a shot. Meanwhile, refrigerated distributor trucks running across state lines at 3:00 AM carry pallets of Glopratchet on the outside, and bulk unlicensed pharmaceutical precursors, untraceable casino cash, and corporate surveillance hardware inside hollowed-out insulated floors.',
      },
    ],
  },
  operativeFunction:
    'Civic Oligarchy, Bernaysian Engineering of Consent, Glopratchet Chemical Distribution, and Predatory UCC-1 Administrative Foreclosure',
  apparatusAlignment:
    'Edward Bernays (The Engineering of Consent, Symbol & Fear Manipulation) & The Ideological State Apparatus',
  pathologicalDefense:
    'Frictionless Teflon Charm & Tailored Seersucker Shielding Deep Biological Swamp Phobia, Cowardice, and Panic of Physical Reality',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING HEART RATE',
    value: '68 BPM // COLD TEFLON',
    subtext: 'Zero Guilt / Sociopathic Baseline vs Worker 115 BPM',
    status: 'nominal',
  },
  {
    label: 'GLOPRATCHET MARGIN',
    value: '400% Q4 REV // 36-HR JAW LOCK',
    subtext: 'Synthetic Analogs & Grey-Market Surfactant Neuro-Stimulant',
    status: 'alert',
  },
  {
    label: 'OCULAR FOCUS',
    value: 'PREDATORY WARMTH',
    subtext: 'Micro-Nodding Vulnerability Scan / Smiles Like a Hunter Checking a Snare',
    status: 'nominal',
  },
  {
    label: 'VOCAL CADENCE',
    value: 'TEFLON DRAWL',
    subtext: 'Youth Pastor Modulated Pitch / Zero Anger, Shouting or Defensiveness',
    status: 'active',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'BERNAYSIAN_ENGINEERING',
    state: 'ACTIVE',
    protocol: 'Engineering of Consent / Mass Symbol Steering',
    active: true,
  },
  {
    token: 'TEFLON_SMILE',
    state: 'UNBLINKING',
    protocol: 'Weaponized Photogenic Charm & Guilt Suppression',
    active: true,
  },
  {
    token: 'COMMERCE_GLIDE',
    state: 'WEAPONIZED',
    protocol: 'Frictionless Chamber of Commerce Gait in Seersucker',
    active: true,
  },
  {
    token: 'ADMINISTRATIVE_EXTORTION',
    state: 'WEAPONIZED',
    protocol: 'Compounded UCC-1 Foreclosure & Legal Asphyxiation',
    active: true,
  },
  {
    token: 'CHEMICAL_LOGISTICS',
    state: 'ACTIVE',
    protocol: 'Refrigerated Precursor Transit & 20-Ft Aquifer Drawdown',
    active: true,
  },
  {
    token: 'BIOLOGICAL_REVULSION',
    state: 'DEVOURING',
    protocol: 'Feral Swamp Mud Phobia & Deep Physical Cowardice',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'The Solitary Pilot',
    role: 'Scavenger Mechanic / Radar-Ghost Aviator',
    recordId: '020',
    quote:
      'He looks at me like a piece of dead farm machinery he\'s figuring out how to scrap. He slides that 2011 UCC-1 filing across the glass table with a smile like a preacher selling burial plots, thinking his paper tricks make him god.',
  },
  {
    name: 'Simo Beeing',
    role: 'The Feral Coder / Algorithmic Exile',
    recordId: '002',
    quote:
      'He came into the barn offering Atlanta corporate suites and six figures to optimize his delivery routes. Delivery trucks hauling redneck battery acid. I poured his own energy drink on his Italian shoes just to watch him gag on the physical universe.',
  },
  {
    name: 'Dangote Sage',
    role: 'Regional Director / Structural Marxist (DNR)',
    recordId: '029',
    quote:
      'Zap believes his press releases and country club galas alter material reality. When my drone wardens locked his pumping turbines with federal seals, his smile froze. You cannot engineer the consent of an ideological state apparatus.',
  },
  {
    name: 'Snake Crotch',
    role: 'Ursine Gator-Matron / Swamp Sovereign',
    recordId: '042',
    quote:
      'His ditchers poisoned my nesting mounds with chemical wash. I walked onto his manicured golf green with a rusted shotgun smelling of swamp muck. That smiling seersucker man shivered like a gut-shot hog. He knows what he is in the dark.',
  },
  {
    name: 'Adince Louvin',
    role: 'Mystic Structural Engineer / The Crucible',
    recordId: '054',
    quote:
      'There is no builder here, Zap. This crushed can, this syrup... it is the spiritual correspondence of an absolute, paralyzing cowardice. You aren\'t an architect, child. You are just a desperately lonely, shivering coward hiding inside a country club, terrified that one day the mud is going to rise up and swallow you whole.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'LOGISTICAL REALITY // ADMINISTRATIVE APPARATUS // THE GAP',
    objective:
      'A rigorous, unsentimental cataloging of the character\'s physical, logistical, and economic reality. The actor must entirely discard the myth of "movie-villain violence." Zap does not use guns. He uses commercial and administrative machinery.',
    details: [
      {
        label: 'Objective Logistical Facts',
        content:
          '* Operates out of the private lounge behind the golf simulator at the Pine Hollow Country Club. He is insulated behind a wall of LLCs, county commissioners who owe him their campaign war chests, and an army of clean-cut route distributors in polo shirts.\n* The physical toll of Glopratchet on the basin is horrific. Workers addicted to it exhibit yellowing eye whites from liver strain, rampant dental decay from citric acid, resting heart rates of 115 BPM, and chronic kidney stones passing in hot corrugated metal outhouses. When they crash, they suffer full chemical dysphoria, uncontrollable muscle twitches, and vomiting. Zap controls the labor force because withdrawing from his product leaves a man unable to walk for four days.\n* Glopratchet is a logistics cover. Refrigerated distributor trucks running across state lines at 3:00 AM carry pallets of the drink on the outside, and bulk quantities of unlicensed pharmaceutical precursors, untraceable casino cash, and corporate surveillance hardware inside hollowed-out insulated floors.\n* Zap\'s bottling plant utilizes massive, high-draw three-phase industrial turbine pumps that drop the local aquifer water table by twenty feet. This causes private shallow wells across the county to suck up orange sulfur silt, air-lock their pump impellers, and burn out the electric motors of local farmers. To get clean water, locals are forced to buy municipal tap water trucked in by Zap\'s own subsidiaries.\n* He holds the legal foreclosure deeds on the properties of his enemies. He targets The Solitary Pilot (020) using a notarized Uniform Commercial Code (UCC-1) fixture filing filed at the county probate court, tied to an unpaid fertilizer bill from 2011 that has compounded at 18% statutory interest.',
      },
      {
        label: 'Internal Reality & Character Beliefs',
        content:
          '* Zap believes that the people of the basin are irrational, emotional children who desperately want to be told what to do and what to consume.\n* He believes that physical violence is a low-class, inefficient tool used only by men who lack the intellect to manipulate the law and the media. A bullet causes an investigation; a poisoned water well causes people to buy your bottled water.\n* He believes that he is performing a vital civic duty. By engineering the desires of the herd, he keeps the economy moving and prevents the chaotic, violent collapse of the rural South.\n* He believes in the absolute power of the "Spectacle." If the packaging is clean, the smile is bright, and the press release is perfectly worded, reality itself becomes irrelevant.',
      },
      {
        label: 'Network Perception & Societal Intersections',
        content:
          '* The Solitary Pilot (020): Views Zap as an existential enslaver attempting to strip humanity of its agency by putting digital and legal padlocks on the physical universe.\n* Simo Beeing (002): The Feral Coder considers Zap\'s operation a grotesque, low-IQ racket. When Zap tries to hire Simo, Simo laughs, insulted by the idea of applying pristine reinforcement algorithms to "delivery trucks hauling redneck battery acid."\n* Dangote Sage (029): The Althusserian Regional Director of the DNR views Zap as a purveyor of the Ideological State Apparatus. Sage ignores Zap\'s PR campaigns entirely, deploying the Repressive State Apparatus (the drone wardens) to systematically padlock Zap\'s infrastructure.',
      },
    ],
    alert:
      'THE GAP (THE ENGINE OF THE CHARACTER):\nZap believes he is an untouchable, elite mastermind orchestrating the lives of the basin from his air-conditioned clubhouse, completely immune to the filth and decay he profits from. The reality--the tragic, profoundly buried gap the actor must navigate--is that Zap\'s reliance on public relations and administrative leverage is a massive, frantic phobia of the physical, biological world. He wears pristine seersucker and drives a spotless pearl-white truck because he is deathly, pathologically afraid of the mud, the blood, and the feral nature of the swamp. He manipulates people from afar because he is physically a coward. If a man actually bypassed the LLCs, the lawyers, and the PR spin to stand in front of him with a bloody wrench, Zap\'s entire psychological architecture would collapse into pure, shivering panic. He plays the smiling god because he is terrified of being an animal.',
    incidentFile: 'INTERNAL CORE ANOMALY // THE GAP',
  },
  {
    number: '2',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'TACTICAL DOMINATION // IMMEDIATE ADMINISTRATIVE EXTORTION',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Bernaysian manipulation into a specific, high-stakes, actionable beat. The engineering of consent must be grounded in tactical, interpersonal domination and immediate administrative extortion.',
    details: [
      {
        label: 'The Specific Want (The Objective)',
        content:
          'It is 11:00 AM on the shaded, manicured verandah of the Pine Hollow Country Club. Zap is sipping an iced tea with mint. He has used a back-channel local sheriff\'s deputy to drag The Solitary Pilot (020) to the clubhouse.\nIn this exact beat, Zap wants to force the Pilot to surrender the keys, the title, and the geographical location of his unregistered, radar-ghosting hybrid aircraft. His objective is not to yell at the Pilot or threaten him with a gun. Zap wants to casually slide the 2011 UCC-1 fixture filing across the glass patio table, proving that Zap legally owns the Pilot\'s barn and everything inside it. Zap wants to extort the aircraft with a warm, folksy smile, framing the total destruction of the Pilot\'s life as a "friendly administrative restructuring."',
      },
      {
        label: 'The Concrete Obstacle',
        content:
          'The Pilot\'s absolute, silent, physical contempt and refusal to engage in the PR game. The Pilot is standing on the pristine deck in grease-stained boots, his hands shaking with an intermittent neurological tremor, smelling of scorched synthetic oil. The Pilot does not speak corporate jargon. He does not care about the country club. The obstacle is a man whose entire existence is rooted in raw physical mechanics, rendering Zap\'s psychological manipulation deeply ineffective.',
      },
      {
        label: 'Relationship Mapping',
        content:
          '* From The Solitary Pilot: Zap needs psychological submission and the illusion of consent. He relates to the Pilot not as a dangerous smuggler, but as a dirty, obsolete piece of farm equipment that needs to be legally liquidated.\n* From the UCC-1 Document: He relates to the legal filing as a magic wand. It is the ultimate Bernaysian tool: turning a violent theft into a boring, unassailable administrative procedure.\n* From the Verandah: He relates to the manicured, air-conditioned space as his invincible armor. The cleanliness of the club proves his moral superiority over the mud-caked mechanic.',
      },
    ],
  },
  {
    number: '3',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'SENSORY IMAGINATION // THE "MAGIC IF" // THE CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views all human interaction as a focus group, and all suffering as a public relations problem to be spun. The actor must completely eradicate the instinct for genuine human empathy.',
    details: [
      {
        label: 'The "Magic If"',
        content:
          'If I genuinely, physically believed that human beings were essentially programmable meat-puppets--if every time someone cried, raged, or begged, I didn\'t see a soul, but only saw a set of psychological buttons waiting to be pushed--how would I smile?\nMy smile would not reach my eyes. It would be a perfectly calibrated muscular contraction designed to induce compliance. I would smile the way a hunter checks a snare.\nIf I knew that the syrup I manufactured was literally dissolving the teeth and destroying the kidneys of thousands of men, but the quarterly profit reports showed a 400% increase in revenue, how would I feel? I would feel a profound, radiant, untouchable validation. The suffering of the workers is not my fault; it is proof of my genius. They chose to drink it. I engineered their consent.\nIf a man came onto my pristine country club patio smelling of diesel fuel and sweat, the physical sensation would not be fear. It would be an intense, visceral, biological revulsion. The physical sensation of this belief is a constant, high-frequency need to remain completely frictionless. I am coated in Teflon. Nothing sticks to me. I am the architect of reality.',
      },
      {
        label: 'Pre-Story Improv Focus (The Crucible: The Smiling Foreclosure)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the weaponization of charm and the absolute suppression of guilt.\n* The Exercise: The "Smiling Foreclosure." The actor is placed in a comfortable chair in a rehearsal room, given a prop drink and a stack of papers. Five other actors enter the room one by one. These actors are instructed to present horrific, heartbreaking personal tragedies directly caused by the seated actor\'s business practices (e.g., "Your company poisoned my well, my livestock are dead, my children are sick").\n* The Task: The actor playing Zap must refuse to acknowledge the moral horror of the accusation. They must actively, aggressively re-frame the tragedy into a positive, forward-looking public relations opportunity.\n* The Psychological Condition: The actor must not yell, get defensive, or act evil. They must lean forward, project deep, completely fabricated warmth, and use corporate/folksy metaphors to completely invalidate the partner\'s reality. When the actor can look a weeping mother in the eye, smile warmly, and calmly explain that the death of her livestock is actually a "wonderful opportunity to transition into modern, high-yield municipal water dependency," while maintaining a resting heart rate, the baseline of the PR Architect is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'PHYSICAL GROUNDING',
    tag: 'INDEPENDENT ACTIVITY // VEHICLE DETAILING // STERILE PARADOX',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly pristine, and sterile reality of the Civic Titan, providing a stark physical contrast to the feral mud of the basin.',
    details: [
      {
        label: 'The Independent Activity: Detailing the Pearl Denali',
        content:
          'Zap is standing in the blazing midday sun on the asphalt of the country club parking lot, meticulously cleaning a microscopic speck of red-clay dust off the hood of his pristine, pearl-white GMC Sierra Denali.\n\n* The Task: He must use an expensive, plush microfiber cloth and a bottle of high-end detailing spray. He is applying the spray, wiping the surface in perfect, overlapping, frictionless circles, checking the reflection of the paint from multiple angles to ensure absolute, mirror-like perfection.\n* The Physical Constraints: He is wearing a tailored, pale-blue seersucker suit and a pristine white shirt. The temperature is 95 degrees with 90% humidity. He cannot sweat through the suit. He cannot allow the microfiber cloth to touch the ground or his own skin. He must maintain the absolute, sterile purity of the vehicle\'s surface.\n* The Execution: The actor must perform this delicate, obsessive, high-end domestic task with the terrifying, rhythmic devotion of a surgeon scrubbing in. While he is doing this, he is casually dictating a logistics manifest over a Bluetooth earpiece--a manifest detailing the movement of thirty drums of unlicensed pharmaceutical precursors hidden inside a Glopratchet truck. This activity drills the core physical paradox of the character: executing acts of massive, highly toxic, county-wide criminality while obsessively, pathologically managing an immaculate, gleaming, utterly sterile exterior facade.',
      },
    ],
  },
  {
    number: '5',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'STIMULI COLLISION // 3 ENCOUNTERS // POV MONOLOGUE // DIVERGENCE',
    objective:
      'We must test Zap\'s Bernaysian philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "smarmy businessman." We must force the actor into situations where his PR matrix clashes violently with the raw realities of the basin.',
    instances: [
      {
        id: 'INST_01',
        title: 'Instance 1: The Failure of the Spectacle against the RSA (Dangote Sage - 029)',
        description:
          'Dangote Sage (029), the Althusserian Regional Director of the DNR, has just ordered a fleet of twelve uniform airboats to pad-lock Glopratchet\'s flagship pumping station, citing a microscopic 0.02% variance in the soil\'s pH levels. Zap arrives in his Denali and attempts to invite Director Sage to a corporate gala, offering glowing media coverage, campaign donations, and community partnership.\n* Discovered Behavior: A terrifying, breathless, ontological short-circuit. Zap smiles his warmest, most persuasive smile. Director Sage does not even look at him, simply sliding the federal pad-lock onto the turbine pump. The actor executes a sudden, violent microscopic flinch behind the smile. Zap realizes that public relations are utterly useless against a man executing mathematical state force. His smile remains frozen, but his eyes flood with raw administrative panic as his infrastructure is legally asphyxiated.',
      },
      {
        id: 'INST_02',
        title: 'Instance 2: The Refusal of the Hyperreal (Simo Beeing - 002)',
        description:
          'Simo Beeing (002), the Feral Coder, has bypassed Glopratchet\'s encrypted corporate server farms. Zap visits the boy\'s rotting, manure-scented pole barn to hire him with promises of an Atlanta corporate apartment and a six-figure consulting retainer.\n* Discovered Behavior: Profound, sickening cognitive dissonance. Simo looks at Zap as a pathetic dinosaur of 20th-century consumerism. When Simo deliberately pours a can of Glopratchet directly onto Zap\'s pristine Italian leather shoes, the actor\'s body reacts with violent, biological revulsion. Zap discovers that his entire empire of engineered desire has zero leverage over a mind that has deleted the physical universe. Zap retreats with ruined shoes, profoundly shaken.',
      },
      {
        id: 'INST_03',
        title: 'Instance 3: The Biological Terror (Snake Crotch - 042)',
        description:
          'Snake Crotch (042), the Ursine Gator-Matron, has found her nesting mounds poisoned by industrial chemical discharge from Zap\'s bottling facility. She breaches Pine Hollow Country Club at dusk, tracking swamp mud across immaculate greens and cornering Zap with a rusted shotgun, stinking of volcanic microbial heat, rotting pine straw, and reptilian musk.\n* Discovered Behavior: Absolute, shivering, feral cowardice. Confronted with the apex sovereign of the swamp, Zap\'s Bernaysian matrix completely evaporates. The tailored posture collapses. The smile vanishes. He does not try to spin. He discovers the paralyzing terror of a man who realizes all the LLCs and press releases cannot stop a feral woman from dragging him under the weed line. He cowers, backing away in total surrender to the mud.',
      },
    ],
    details: [
      {
        label: 'Point-of-View Work (The Continuous Internal Monologue)',
        content:
          '"Look at them. They love it. They think it makes them strong. They think it\'s the fuel of the working man. They have no idea what\'s in the drum. I didn\'t force them to drink it; I just built the billboard. I put the neon label on the can and told them it was freedom. And they swallowed it whole. Their motors are burning out. The water in their wells is turning to sulfur sludge, and they use their last five dollars to buy my filtered water to wash down my chemicals. It\'s a perfect, closed loop. I am the architect of their reality. They hate the government, they hate the liberals, they hate the system, but they love the brand. As long as the brand smiles at them, I can harvest every drop of marrow in their bones."',
      },
      {
        label: 'The Divergence List (Where Private Dogma Collides with Reality)',
        content:
          '* Zap believes he is an untouchable, elite mastermind controlling the county. The truth is, his entire power structure is a fragile house of cards dependent on the mass hallucination of his brand; he is terrified of the physical world because he possesses absolutely zero physical competence.\n* Zap believes he is civilizing the basin through industry. The truth is, he is a parasite, causing vastly more physical and biological destruction than the cartels, masking his apocalypse behind glossy magazine covers and hospital charity dinners.\n* Zap believes his administrative and legal leverage is absolute. The truth is, if he ever pushes the wrong individual (like the Pilot or Snake Crotch) past the point where legal threats matter, his PR armor will spontaneously combust, and the terrified, soft, cowardly man underneath the seersucker will be instantly, brutally exposed.',
      },
    ],
  },
  {
    number: '6',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'CHAMBER OF COMMERCE GLIDE // THE TEFLON SMILE // VOCAL DRAWL',
    objective:
      'We look back at the tested instances, the sensory constraints of the Crucible, and the vehicle-detailing activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is a pristine, frictionless, heavily scented advertisement for a toxic empire?',
    details: [
      {
        label: 'The Physical Baseline: The Chamber of Commerce Glide and the Teflon Smile',
        content:
          'Zap\'s physical life is defined by extreme, unrelenting, agonizingly curated smoothness. He completely rejects the heavy, grounded, sweat-stained slog of the laborers or the rigid, military march of the structural bureaucrats. He moves like a politician campaigning in a room full of donors.\n\n* The Posture (The Pliable Anchor): The actor must center their energy in the upper chest, leading with an open, welcoming, but fundamentally hollow posture. His shoulders are relaxed. When he stands, he often hooks one thumb casually into his pocket. He occupies space with the relaxed, expensive entitlement of a man who knows the air conditioning is set specifically for him.\n* The Gait (The Chamber of Commerce Glide): When he walks, he does not stomp. He glides. The actor must roll their steps smoothly, ensuring that the movement never disturbs the drape of the tailored suit. He moves with a buoyant, frictionless momentum, constantly making minor, accommodating adjustments to avoid brushing against anything dirty or unseemly.\n* The Ocular Reality (The Predatory Warmth): This is the core of the physical choice. Zap always makes eye contact, but it is a weaponized gaze. The actor must practice "smiling with the eyes" while the actual gaze remains coldly calculative. He nods constantly when others speak, feigning deep, empathetic listening, while internally categorizing the speaker\'s vulnerabilities. It is the gaze of a sociopath wearing a mask of southern hospitality.\n* The Vocal Impediment (The Teflon Drawl): He completely eradicates anger, shouting, or emotional desperation from his voice. He speaks in a warm, resonant, perfectly modulated, folksy Southern drawl. His phrasing is laced with comforting, agrarian metaphors. Even when he is delivering a threat that will destroy a family\'s lineage, he speaks with the soothing, upbeat cadence of a youth pastor giving a sermon.',
      },
      {
        label: 'Drilling the Impediment & Portability Check',
        content:
          '* The Drill: The actor must engage in a high-stakes scene with a partner who is weeping, screaming, and attempting to physically assault them, begging for mercy. The actor playing Zap must absolutely refuse to drop the smile. They must not match the partner\'s volume. They must gently, smoothly step out of the path of any physical contact, using the Teflon Smile and the folksy drawl to smoothly, calmly explain why the partner\'s destruction is actually a wonderful, positive development for the community.\n* Portability Check vs. Dangote Sage (029): Sage is a bureaucrat, but Sage\'s control is algorithmic, rigid, and faceless. Sage does not smile; he uses the brutal right angles of the law to crush enemies. Zap is pliable, warm, and manipulative. Zap uses the curves of human psychology. Sage wants you to obey the code; Zap wants you to thank him for putting the chains on you.',
      },
    ],
  },
  {
    number: '7',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'DRAMATIC COLLISION // THE CONTROLLED BURN SPEECH // UCC-1 FILING',
    objective:
      'We place this smiling, frictionless, manipulative architecture into direct dramatic collision with its absolute philosophical and mechanical antithesis: the silent, traumatized, analog reality of the Scavenger Mechanic.',
    details: [
      {
        label: 'The Textual Encounter & Execution as Repetition',
        content:
          'It is 11:00 AM on the shaded, manicured verandah of the Pine Hollow Country Club. Zap Applebrooke is sipping iced tea with mint. He has summoned The Solitary Pilot (020). The Pilot stands on the pristine deck in grease-stained boots, his right hand shaking with the intermittent neurological tremor caused by the lightning strike. Zap knows that the Pilot\'s un-geofenced, radar-ghosting utility aircraft is the only thing moving in the county airspace that Zap\'s distribution network doesn\'t track. Zap also knows that his own father bought the bad debts from the pilot\'s old man. Zap has the legal foreclosure deed--a 2011 UCC-1 fixture filing--on the table. Zap intends to seize the Pilot\'s barn, the pasture, and the aircraft.\n\nThe actor playing Zap must never deliver his lines as a gloating movie villain or a shouting mob boss. He must process the Pilot\'s physical exhaustion and neurological tremor with microscopic, smiling, predatory precision, treating the Pilot\'s reliance on "mechanical sovereignty" as a pathetic, hilarious, deeply insulting relic of the past. When the Pilot glares at him, Zap must lean into the warmth. Every line Zap delivers must be a chilling, folksy, administrative execution wrapped in a compliment. He speaks with the patient, terrifying affection of a farmer explaining to a dog why it has to be put down.',
      },
      {
        label: 'Specific Substitution: The Diseased Weed in the Rose Garden',
        content:
          'For the actor playing Zap, The Solitary Pilot cannot be treated simply as a dangerous outlaw or a rival. The actor must substitute the Pilot for an incredibly ugly, diseased, dying weed that has sprouted in the middle of Zap\'s award-winning, multi-million-dollar rose garden. Zap is the master gardener, armed with a pair of silver pruning shears, gently explaining to the weed why it is being clipped. When Zap slides the heavy, notarized UCC-1 filing across the glass table, he does not stop smiling. He leans back, crossing his legs in his seersucker suit, ensuring his pristine shoes are visible.',
      },
    ],
    quote:
      'You know what a controlled burn is, don\'t you, buddy? Sometimes you gotta set a fire in the brush just so the big pines can breathe. Nothin\' personal against the brush. It\'s just the cost of a healthy forest. Your daddy left a mess, and that mess compounded at eighteen percent for fifteen years. I own the barn. I own the dirt under the barn. And as of this morning, I own that flying scrap-heap you hide in the trees. We\'re just trimming the dead branches to let the sun in. Hand over the keys, and I\'ll make sure you get a nice, air-conditioned room at the assisted living facility down in town.',
  },
  {
    number: '8',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'CONTACT UNDER PRESSURE // LAPEL GRAB TEST // WEAPONIZED PITY',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie brawling when the physical reality violently breaches his PR perimeter.',
    details: [
      {
        label: 'The Verification Check (The Failure Point)',
        content:
          'During the confrontation, the Pilot realizes that mechanical sovereignty is useless against compound interest and a county judge\'s signature. Driven to absolute desperation, the Pilot does not argue the law. The Pilot lunges forward. His massive, calloused, grease-stained hands--vibrating violently with the neurological tremor--grab the lapels of Zap\'s immaculate seersucker suit. The Pilot hauls the corporate titan out of his wicker chair, slamming him against the thick wooden pillar of the verandah. The Pilot smells of scorching oil and raw diesel. He tells Zap that if the sheriff comes to the barn, the Pilot will fly the helicopter directly into the Glopratchet bottling plant and detonate the turbine.\n\n* The Failure Point: If the actor playing Zap gasps, claws at the Pilot\'s hands, tries to punch the Pilot in the face, or screams in unadulterated panic, the entire architecture of the character has collapsed. If he fights like a normal man trying to survive a bar fight, he is just a thug. He has abandoned the absolute superiority of the PR Architect.',
      },
      {
        label: 'The Correction: Rebuilding the Foundation with Weaponized Pity',
        content:
          'When the physical assault occurs, Zap\'s trauma response must be profoundly psychological, manipulative, and terrifyingly cold, masking his internal cowardice with the armor of the Spectacle.\n* The Physical Rebuild: When the greasy hands grab his suit, Zap\'s muscles must not contract into a defensive, struggling ball. He must instantly go completely, terrifyingly limp. He offers zero physical resistance. The actor must lock their cervical spine, keeping their head perfectly still, inches from the sweating, shaking Pilot\'s face.\n* The Internal Shift: The physical assault is terrifying, but showing fear destroys the illusion. Zap must use the Pilot\'s own trauma against him. The grease on the suit is a violation, but the tremor in the Pilot\'s hands is the target.\n* The Execution: The actor must not blink. He looks directly at the Pilot\'s violently shaking right hand gripping his lapel. The Teflon Smile returns, but it is colder now. He does not raise his voice. He whispers, his tone dripping with weaponized, faux-paternal pity:\n"Look at your hand, son. You can\'t even hold my jacket steady. You think you\'re gonna fly a bomb into my plant? The lightning already fried your brain, and now you\'re just vibrating yourself to pieces. If you kill me, the bank still takes the barn. You\'re just a glitch in the system. Let go of my suit before you embarrass yourself."\n* The Result: The Pilot, staring into the absolute, unblinking, sociopathic pity of a man who just used his deepest neurological trauma as a negotiation tactic, experiences a profound, agonizing cognitive dissonance. The sheer, psychological ruthlessness of the PR Architect breaks the mechanic\'s nerve. The Pilot releases the suit, stepping back, shivering. Zap smoothly brushes the grease off his lapels, adjusts his tie, and sits back down, his smile firmly back in place. The choice is verified.',
      },
    ],
  },
  {
    number: '9',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'AESTHETIC ARMOR // SEERSUCKER SILHOUETTE // OLFACTORY PROFILE',
    objective:
      'Only now, after the internal reality of the Chamber of Commerce Glide, the Teflon Smile, and the esoteric obsession with Bernays are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to pristine, sterile, corporate wealth, hiding the toxic parasite within the country-club shell.',
    cards: [
      {
        title: 'The Silhouette (The Seersucker Armor)',
        content:
          'He wears uncompromisingly crisp, tailored, traditional Southern menswear. Pale-blue or mint-green seersucker suits, tailored perfectly to his frame to hide any physical softness. Crisp, high-thread-count white Oxford shirts. Pastel silk knit ties.',
        subtext: 'Tailored Southern Menswear // Sanitized Shell',
      },
      {
        title: 'The Hardware & Jewels',
        content:
          'He carries no weapons. His tools are entirely administrative and symbolic. He carries a heavy, solid-silver money clip engraved with the country club crest. He wears an expensive, understated platinum Patek Philippe watch.',
        subtext: 'Silver Money Clip // Platinum Patek Philippe',
      },
      {
        title: 'The Vehicle (The Pearl Denali)',
        content:
          'His primary prop is his environment. The pristine, pearl-white GMC Sierra Denali. It is a truck designed for labor, but it has never hauled a piece of wood or seen a muddy road. It is a symbol of power scrubbed of all utility.',
        subtext: 'Pristine Pearl-White GMC Sierra Denali',
      },
      {
        title: 'Grooming & Biological Contrast',
        content:
          'His hair is perfectly styled, parted sharply, showing silver at the temples to project mature authority. His skin is clear, tanned from golf rather than labor. His teeth are impossibly, blindingly white--a direct, visual insult to the rampant dental decay caused by his own energy drink in the basin. His hands are soft, perfectly manicured, and unblemished.',
        subtext: 'Silver Temples // Blinding Teeth // Manicured Hands',
      },
      {
        title: 'The Olfactory Reality',
        content:
          'The actor must project the distinct, jarring, synthetic scent profile of the character. Zap does not smell of the swamp, sweat, or the acrid, chemical stench of the Glopratchet bottling plant. He smells overwhelmingly of expensive, high-end cologne (notes of crisp mint, ozone, and vetiver), expensive leather car interior, and the sharp, sterile scent of dry-cleaning starch. He smells like a perfectly managed lie.',
        subtext: 'Crisp Mint, Ozone & Vetiver // Dry-Cleaning Starch',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'ONGOING CRUCIBLE // ADINCE LOUVIN ENCOUNTER // STRUCTURAL COLLAPSE',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Zap Applebrooke, the ultimate crucible is not a violent confrontation with a pilot, a Marxist, or a bureaucrat--he has the PR spin and the legal leverage to outmaneuver all of them. His crucible is an encounter with an entity who can see entirely through his massive, smiling, Bernaysian architecture and expose the terrified, cowardly, rotting parasite hiding behind the seersucker.',
    alert:
      'THE ONGOING CRUCIBLE (THE ADINCE LOUVIN COLLISION):\nZap, seeking to purchase the land under The Crucible for a massive new logistics hub, visits the abandoned railway substation. He attempts to dazzle Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter. He brings a crushed, empty aluminum can of Glopratchet as a pitch prop, boasting about how many jobs he has created, how much infrastructure he has built, and how his product is the lifeblood of the basin. He expects Adince to be wooed by the corporate narrative.\n\nBut Adince Louvin puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, she looks past the seersucker suit, past the perfect smile, past the theory of Edward Bernays, straight through the crushed aluminum can, and into Zap\'s eyes.\n\nThe actor playing Zap must allow his entire, massive, frictionless fortress to be systematically, utterly obliterated in this beat.',
    incidentFile: 'THE CRUCIBLE EXPERIMENT // DOSSIER 054 COLLISION',
    quote:
      'There is no builder here, Zap. There is no civic titan. This crushed can, this syrup... it isn\'t an instrument of progress. It is the spiritual correspondence of an absolute, paralyzing, suffocating cowardice. You engineer these lies, you poison the water, and you hook these men on chemicals because you are so profoundly, unspeakably terrified that without your money, you are completely useless. You produce nothing. You build nothing. You are just a parasite feeding on the exhaustion of better men. You smile and you wear clean suits because if you ever stopped spinning the narrative, you would have to look in the mirror and admit that you are the rot killing this county. You aren\'t an architect, child. You are just a desperately lonely, shivering coward hiding inside a country club, terrified that one day the mud is going to rise up and swallow you whole.',
    details: [
      {
        label: 'The Catastrophic Structural Collapse of the Teflon Smile',
        content:
          'The actor playing Zap must allow the Chamber of Commerce Glide and the Teflon Smile to experience a total, catastrophic structural collapse. If Zap simply laughs, threatens to sue her, and walks out, the performance is dead. The scene fails.\n\nThe actor must let the unshakeable, perfectly tailored posture slowly, involuntarily cave inward under an astronomical, existential weight. The warm, calculating eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady, manicured hands tremble violently as they reach up, not to strike the mystic, but to frantically, desperately clutch at the lapels of his own suit, as if trying to hold the crumbling illusion of his identity together.\n\nFor the first time in his existence, Zap must look at another human being and realize that the PR campaign has failed. The spectacle is shattered. The monster is exposed.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the smooth drawl of a CEO, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, moral reality. He stumbles backward, abandoning the crushed can on the anvil, fleeing the substation not as a triumphant apex predator of the market, but as a shattered, weeping ghost who has finally realized that no amount of spin can clean the blood off his hands.\n\nThe character is never finished. Zap Applebrooke remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken oligarch sitting in an air-conditioned lounge, staring at a spreadsheet, desperately trying to engineer consent from a universe that knows exactly what he is.',
      },
    ],
  },
];
