import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '035',
  code: 'DOSSIER 0035',
  role: 'THE ROADSIDE HUSTLER / CEO OF THE LEVIATHAN',
  department:
    'DAUGHTRY\'S LEVIATHAN // CORPORATE INTERSTATE FRANCHISE // STERILE CONCRETE MENAGERIES & ARMORED TRUCK STOPS',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 035',
  status:
    'STATUS: ACTIVE TOTALITARIAN SOVEREIGNTY // MONOPOLY ON VIOLENCE // ERADICATION OF THE STATE OF NATURE',
  name: 'PROMETHEUS POSTMODERN DAUGHTRY',
  title: '035: PROMETHEUS POSTMODERN DAUGHTRY',
  subtitle:
    'THE ROADSIDE HUSTLER / CEO OF THE LEVIATHAN | PHILOSOPHY: THOMAS HOBBES (LEVIATHAN & THE STATE OF NATURE)',
  systemId: 'HOBBES-035-DAUGHTRY-LEVIATHAN-CEO',
  subJurisdiction:
    'WIREGRASS BASIN // SOUTHEAST INTERSTATE CORRIDORS // FORTIFIED MENAGERIES & TRUCK STOP MICRO-STATES',
  threatToBiology:
    'HOBBESIAN CENTRALIZED TOTALITARIANISM, THREE-INCH ACRYLIC CONTAINMENT & ABSOLUTE PAVING OF THE WILD',
  threatToBiologyDetails: {
    summary:
      'Embodying the political materialism and absolutism of Thomas Hobbes\'s 1651 masterpiece Leviathan. Operating colossal roadside menageries and fortified truck stop micro-states across the Southeast interstate network. Treating apex predators as physical proof of the violent State of Nature ("solitary, poor, nasty, brutish, and short"), caging them behind three inches of reinforced acrylic glass to enforce human surrender to the Sovereign, utilizing armed private security forces with a monopoly on violence, and systematically bulldozing independent roadside zoos to pave over the chaotic wild.',
    dimensions: [
      {
        vector: 'THE STATE OF NATURE AS RAW CHAOS (THOMAS HOBBES, 1651)',
        altheusserianConcept: 'The Menagerie as Philosophical Threat & Proof of the Abyss',
        content:
          'Hobbes established that without an absolute sovereign authority, the natural condition of mankind is a perpetual "war of every man against every man," where life is "solitary, poor, nasty, brutish, and short." Daughtry cages 600-pound black panthers, bears, and twelve-foot alligators not out of love or conservation, but as living, snarling proof of the raw horror of the State of Nature, demonstrating to tourists why they must surrender their liberties to the Leviathan to remain safe.',
      },
      {
        vector: 'THE UNDIVIDED SOVEREIGN & MONOPOLY ON VIOLENCE',
        altheusserianConcept: 'Draconian Corporate Law, Riot Squads & Paving Over Competitors',
        content:
          'Civilization exists solely through contracts backed by overwhelming physical force. Daughtry governs his compounds with zero crime, flooded with surveillance cameras and heavily armed, uniformed private security. He systematically targets failing mom-and-pop roadside zoos, deploying yellow Caterpillar bulldozers, legal eminent domain, and draconian surrender contracts to crush independence and pave over the mud.',
      },
      {
        vector: 'THE EXISTENTIAL TRAUMA GAP: COSMIC COWARDICE IN A CONCRETE BUNKER',
        altheusserianConcept: 'Pathological Terror of the Wild & The Catastrophic Structural Collapse',
        content:
          'Daughtry\'s obsession with absolute security, reinforced acrylic glass, and armed guards is a massive, agonizing trauma response to his own paralyzing, suffocating terror of the physical world. He is a coward of cosmic proportions who built a concrete bunker over his head. When mystic Adince Louvin (054) exposes that the feral beast already lives within his own heart, his monumental spine collapses into shivering, breathless sob.',
      },
    ],
  },
  operativeFunction:
    'Franchise Expansion of Daughtry\'s Leviathan, Apex Predator Acrylic Containment, Monopolistic Interstate Truck Stop Governance, Forced Contractual Buyouts via Bulldozer Threat, Total Eradication of the State of Nature',
  apparatusAlignment:
    'Thomas Hobbes (Leviathan, 1651) // Materialist Mechanistic Behaviorism // The Undivided Sovereign & Monopoly on Violence',
  pathologicalDefense:
    'The Leviathan\'s Plinth, The Mechanistic Glide, The Sovereign\'s Scan Masking Paralyzing Terror of the Feral World and Internal Chaos',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'KINETIC POSTURE AXIS',
    value: '180 deg (LEVIATHAN\'S PLINTH)',
    subtext:
      'Immovable Roman column centered deep in chest and base of spine; zero wasted kinetic twitching or slouch',
    status: 'active',
  },
  {
    label: 'OCULAR BLINK RATE',
    value: '< 1 BLINK/MIN (SOVEREIGN\'S SCAN)',
    subtext:
      'Dead, unblinking surveillance camera clarity; viewing humans as mechanistic machines of appetites and aversions',
    status: 'alert',
  },
  {
    label: 'GAIT PROPULSION VECTOR',
    value: '0.000 FRICTION (MECHANISTIC GLIDE)',
    subtext:
      'Multi-ton hydraulic press momentum; crowds and workers instinctively part like water around the bow of a battleship',
    status: 'nominal',
  },
  {
    label: 'LIBERTY & INDEPENDENCE TOLERANCE',
    value: '0.000 (ERADICATED)',
    subtext:
      'Viewing freedom as a fatal disease of the State of Nature; demanding total submission through contracts and armed force',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'LEVIATHAN_SOVEREIGNTY',
    state: 'SOVEREIGN',
    protocol:
      'Executing absolute, undivided central authority across fortified interstate compounds to abolish the chaotic State of Nature.',
    active: true,
  },
  {
    token: 'LEVIATHANS_PLINTH',
    state: 'ACTIVE',
    protocol:
      'Centering kinetic mass deep in the chest and base of spine like an unbending Roman column, radiating immovable monumental authority.',
    active: true,
  },
  {
    token: 'MECHANISTIC_GLIDE',
    state: 'ACTIVE',
    protocol:
      'Executing frictionless, continuous hydraulic momentum through facilities without yielding to pedestrian or subordinate traffic.',
    active: true,
  },
  {
    token: 'SOVEREIGNS_SCAN',
    state: 'UNBLINKING',
    protocol:
      'Zero-blink ocular surveillance treating human beings as mechanical automata driven exclusively by fear of death and desire for comfort.',
    active: true,
  },
  {
    token: 'SOVEREIGNS_DECREE',
    state: 'DEAFENING',
    protocol:
      'Resonant, perfectly modulated baritone delivery devoid of rising inflections or questioning cadence, projecting public address finality.',
    active: true,
  },
  {
    token: 'MONOPOLY_ON_VIOLENCE',
    state: 'WEAPONIZED',
    protocol:
      'Maintaining heavily armed, uniformed private security forces to suppress dissent, execute riot control, and enforce sovereign order.',
    active: true,
  },
  {
    token: 'ACRYLIC_CONTAINMENT_SHIELD',
    state: 'WEAPONIZED',
    protocol:
      'Three-inch reinforced acrylic glass dome barriers caging apex predators as sensory proof of the feral savagery outside the Commonwealth.',
    active: true,
  },
  {
    token: 'BULLDOZER_EXPANSION_PURGE',
    state: 'ACTIVE',
    protocol:
      'Targeting failing roadside zoos with Caterpillar bulldozers and fifty-page legal surrender contracts to pave over independent mud.',
    active: true,
  },
  {
    token: 'STATE_OF_NATURE_ERADICATION',
    state: 'WEAPONIZED',
    protocol:
      'Abolishing the "war of every man against every man" by replacing swamp wilderness with bleached concrete and totalitarian security.',
    active: true,
  },
  {
    token: 'TRAUMA_COWARDICE_ARMOR',
    state: 'CRITICAL',
    protocol:
      'Brutal concrete fortresses masking a shivering inner child paralyzed by terror of the physical world and internal feral darkness.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'SNAKE CROTCH',
    role: 'URSINE GATOR-MATRON // THE BIOLOGICAL NOMOS',
    recordId: '006',
    quote:
      'The Ursine Gator-Matron views Daughtry as the ultimate, invading enemy of her biological Nomos. She feeds his corporate trappers to her swamp. Daughtry views her as a filthy savage who must be caged or exterminated.',
  },
  {
    name: 'CARLY MARBLES',
    role: 'THE MIDNIGHT HUCKSTER // ARCHITECT OF THE MOB',
    recordId: '024',
    quote:
      'The Architect of the Mob creates chaotic, irrational crowds. Daughtry views her pop-up markets as a disgusting relapse into the State of Nature, deploying riot squads to crush her mobs on his asphalt.',
  },
  {
    name: 'SHERIFF RYAN DAVID',
    role: 'THE HOPPEAN ARISTOCRAT // DECENTRALIZED SOVEREIGN',
    recordId: '001',
    quote:
      'The Hoppean aristocrat believes in decentralized, private property. Daughtry uses his massive lobbying power and state eminent domain to pave right over David\'s borders, proving the centralized state always crushes the feudal lord.',
  },
  {
    name: 'ZAP APPLEBROOKE',
    role: 'PR ARCHITECT & CORPORATE STRATEGIST',
    recordId: '004',
    quote:
      'The PR Architect rules through soft power and advertising. Daughtry views Applebrooke as a weak, modern coward, believing that pretty billboards will never hold society together when the lights go out; only the primal fear of violent death maintains order.',
  },
  {
    name: 'R.C. SPURL',
    role: 'ROGUE STATE TROOPER // THE HIGHWAY RONIN',
    recordId: '005',
    quote:
      'The Rogue State Trooper believes in divine justice. Daughtry laughs in his face, waving his state-sanctioned operational licenses to prove that the Leviathan\'s paperwork always overrules the wrath of God.',
  },
  {
    name: 'ADINCE LOUVIN',
    role: 'MYSTIC STRUCTURAL ENGINEER // THE CRUCIBLE',
    recordId: '054',
    quote:
      'There is no great sovereign here, Prometheus. There is no triumph over the wild. This scratched glass, your concrete domes, your armed guards... they aren\'t the architecture of a savior. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of your own soul. You aren\'t the architect of civilization, child. You are just a desperately lonely, shivering coward, locked inside a concrete bunker of your own making, terrified that one day the glass is going to break, and you will finally have to look in the mirror and see the monster staring back.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'Given Circumstances',
    tag: 'THE PHYSICAL, LOGISTICAL, AND CORPORATE REALITY',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and corporate reality. The actor must entirely discard the modern, liberal instinct to value "freedom," "nature," or "individuality." To Daughtry, nature is a slaughterhouse, and freedom is just the freedom to be murdered in the dark.',
    alert:
      'OPERATIONAL REALITY // FORTIFIED INTERSTATE LEVIATHAN:\nDaughtry operates Daughtry\'s Leviathan: towering fortresses of pristine concrete, burning neon, and massive air-conditioned domes dominating interstate exits. Housing apex predators behind three inches of reinforced acrylic glass with zero natural foliage. Bordered by heavy Caterpillar bulldozers and private security contractors with a monopoly on violence.',
    details: [
      {
        label: 'Objective Facts',
        content:
          '* Daughtry operates Daughtry\'s Leviathan. His compounds are inescapable beacons on the interstate: hundred-foot neon signs, acres of flawless, bleached concrete, and heavily fortified perimeters.\n* He houses apex predators--panthers, bears, alligators--in massive, sterile, air-conditioned domes behind three inches of reinforced acrylic glass. The enclosures are completely devoid of natural foliage; they are brutalist, easily sterilized concrete habitats.\n* He is aggressively expanding into the Southwest, systematically targeting small, independent, run-down roadside zoos. He bankrupts them, seizes their land, euthanizes or absorbs their animals, and bulldozes their rusted cages to erect his uniform, pristine franchises.\n* His workforce is composed of heavily exploited, often undocumented cage-cleaners and service workers. Every employee and customer interaction is bound by airtight, draconian legal contracts and liability waivers.\n* His security forces are heavily armed, uniformed, and possess a total monopoly on violence within the borders of his property.',
      },
      {
        label: 'What The Character Believes (The Internal Reality)',
        content:
          '* Daughtry believes that human beings are merely biological machines. There is no soul, no transcendent morality, and no higher purpose. Humans are driven exclusively by the fear of death and the desire for comfort.\n* He believes the "State of Nature" is an intolerable, chaotic hellscape. The swamp, the feral animals, and the independent squatters of the basin represent a disease of anarchy that must be eradicated.\n* He believes that true peace can only be achieved when individuals surrender their liberty to an absolute Sovereign. His truck stops are perfectly functioning commonwealths because he rules them with an iron fist.\n* He believes that contracts backed by the threat of overwhelming force are the only things separating civilization from the abyss.',
      },
      {
        label: 'What Others Say About Him',
        content:
          '* Snake Crotch (006): The Ursine Gator-Matron views him as the ultimate, invading enemy of her biological Nomos. She feeds his corporate trappers to her swamp. Daughtry views her as a filthy savage who must be caged or exterminated.\n* Carly Marbles (024): The Architect of the Mob creates chaotic, irrational crowds. Daughtry views her pop-up markets as a disgusting relapse into the State of Nature, deploying riot squads to crush her mobs on his asphalt.\n* Sheriff Ryan David (001): The Hoppean aristocrat believes in decentralized, private property. Daughtry uses his massive lobbying power and state eminent domain to pave right over David\'s borders, proving the centralized state always crushes the feudal lord.\n* Zap Applebrooke (004): The PR Architect rules through soft power and advertising. Daughtry views Applebrooke as a weak, modern coward, believing that pretty billboards will never hold society together when the lights go out; only the primal fear of violent death maintains order.\n* R.C. Spurl (005): The Rogue State Trooper believes in divine justice. Daughtry laughs in his face, waving his state-sanctioned operational licenses to prove that the Leviathan\'s paperwork always overrules the wrath of God.',
      },
      {
        label: 'The Gap (The Engine of the Character)',
        content:
          'Daughtry believes he is a transcendent, hyper-rational architect of civilization, a benevolent dictator saving humanity from its own brutish nature by building fortresses of light and concrete. The reality--the tragic, profoundly buried gap the actor must navigate--is that Daughtry\'s obsession with absolute security is a massive, agonizing trauma response to his own paralyzing, suffocating terror of the physical world. He is a coward of cosmic proportions. He builds three-inch acrylic walls, surrounds himself with armed guards, and exterminates independent zoos because he is unspeakably terrified that if he ever lost control for a single second, the chaotic, violent nature of the universe would instantly tear him to pieces. He cages the beasts not to educate the public, but to prove to his own shivering, terrified inner child that he has finally conquered the monsters in the dark. His totalitarianism is just a concrete blanket pulled over his head.',
      },
    ],
  },
  {
    number: '02',
    title: 'Want, Obstacle, Relationship',
    tag: 'TACTICAL DOMINATION & THE SOCIAL CONTRACT',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Thomas Hobbes into a specific, high-stakes, actionable beat. The establishment of the Social Contract cannot be acted abstractly; it must be grounded in tactical, interpersonal domination and immediate, corporate expansion.',
    alert:
      'HIGH NOON CONFRONTATION // GEORGIA INTERSTATE EXIT:\nDaughtry stands in the dirt parking lot of a failing roadside zoo with three idling Caterpillar bulldozers. Objective: Force the weeping owner to sign a fifty-page surrender contract, surrendering his property, animals, and liberty in exchange for a meager corporate buyout.',
    details: [
      {
        label: 'The Specific Want (The Objective)',
        content:
          'It is noon, baking under the brutal Georgia sun. Daughtry is standing in the dirt parking lot of a failing, independent, chaotic mom-and-pop roadside zoo on a valuable interstate exit. Behind him, three massive, yellow Caterpillar bulldozers idle menacingly.\nIn this exact beat, Daughtry wants to eradicate the State of Nature. His objective is to force the desperate, weeping owner of the independent zoo to sign a fifty-page, draconian franchise surrender contract. He wants to physically take the pen, place it in the man\'s trembling hand, and force him to sign away his property, his animals, and his liberty in exchange for a meager corporate buyout. He wants the man to willingly surrender to the Leviathan.',
      },
      {
        label: 'The Concrete Obstacle',
        content:
          'The owner\'s desperate, irrational, emotional attachment to his "freedom" and his animals. The owner is screaming, holding a rusted shotgun, refusing to sign, claiming he built this zoo with his own two hands and that this is a free country. The obstacle is a human being clinging to the romantic, suicidal illusion of independence, actively resisting the safety of the totalitarian cage.',
      },
      {
        label: 'Relationship Mapping',
        content:
          '* From the Zoo Owner: Daughtry needs absolute, terrified submission. He relates to the owner not as a fellow businessman, but as a primitive, filthy savage standing in the mud, begging to be civilized.\n* From the Shotgun: He relates to the rusted weapon with profound, clinical amusement. It is the pathetic, primitive tool of the State of Nature, completely useless against the organized, legal violence of his corporation.\n* From the Bulldozers: He relates to the idling machines as his archangels. They are the instruments of the Sovereign, ready to wipe the slate clean and pour the concrete of the new world.',
      },
    ],
  },
  {
    number: '03',
    title: 'Personalizing the Circumstances',
    tag: 'SENSORY & KINESTHETIC SOVEREIGN DISCIPLINE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views all human liberty as a fatal disease, and who experiences absolute control as the only valid form of peace.',
    alert:
      'PRE-STORY IMPROV CRUCIBLE // THE SOVEREIGN\'S GRID:\nA room filled with chaotic clutter and five hyperactive, shouting actors. Daughtry must bring the entire room into perfect, silent, geometric order without raising his voice or running, establishing unblinking dictatorial authority.',
    details: [
      {
        label: 'The "Magic If"',
        content:
          'If I genuinely, physically believed that without police, cameras, and contracts, my own mother would slit my throat for a piece of bread--how would I view a man who preaches "freedom"?\nI would view him as a suicidal maniac actively trying to burn down the only lifeboat in the ocean. I would feel a deep, cold, righteous duty to lock him in a cell for his own good.\nIf I believed that animals were just meat-based machines devoid of souls, and humans were just slightly more complex meat-based machines, how would I look at a crowd of tourists? I would look at them the way a factory manager looks at a conveyor belt of product. I would calculate their trajectory, their input, and their output.\nThe physical sensation of this belief is a constant, heavy, perfectly regulated equilibrium. My body is a concrete bunker. I do not sweat. I do not shake. I do not react to sudden noises. I am the absolute center of gravity in any room I enter. The chaos of the world crashes against me and shatters.',
      },
      {
        label: 'Pre-Story Improv Focus (The Crucible)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the eradication of chaos and the execution of absolute, mechanistic authority.\n\n* The Exercise: The "Sovereign\'s Grid." The actor is placed in a large rehearsal room filled with chaotic clutter (chairs overturned, papers scattered, random props). Five other actors enter the room and are instructed to behave like hyperactive, unpredictable children, running, shouting, and moving objects randomly.\n* The Task: The actor playing Daughtry must bring the entire room into perfect, silent, geometric order without ever raising their voice or running.\n* The Psychological Condition: The actor must establish a terrifying, unblinking authority. They must walk to an actor, point to a specific spot on the floor, and use a low, absolute, commanding tone to order them to stand there. If the actor disobeys, Daughtry must invade their personal space with massive, unyielding physical presence until they comply. He must systematically herd the chaotic actors into a perfectly spaced grid and order the clutter removed. When the actor can force a room full of chaotic, energetic people to stand perfectly still in terrified, silent compliance purely through the exertion of dictatorial will, the baseline of the Leviathan is established.',
      },
    ],
  },
  {
    number: '04',
    title: 'Physical Grounding',
    tag: 'INDEPENDENT ACTIVITY & CLINICAL DETACHMENT',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly sterile, and high-stakes reality of the massive menagerie, providing a stark physical contrast to the feral mud of the basin.',
    alert:
      'ACRYLIC HABITAT SCAN // OBSERVATION DECK PROTOCOL:\nInspecting structural integrity and acoustic limits while a 600-lb feral black panther repeatedly slams into the three-inch reinforced acrylic glass inches from his face. Zero startle reflex, zero flinching.',
    details: [
      {
        label: 'The Independent Activity',
        content:
          'Daughtry is standing in the pristine, brightly lit, air-conditioned observation deck of his flagship enclosure.\n\n* The Task: He is manually testing the structural integrity and sensory boundaries of the habitat. He holds a digital decibel meter in one hand and a laser-guided surface thermometer in the other. He must systematically scan the three-inch reinforced acrylic glass, checking for microscopic temperature variances, while logging the acoustic volume of the tourists on a pristine clipboard.\n* The Physical Constraints: On the other side of the glass, a massive, 600-pound feral black panther is exhibiting severe stress behaviors. The beast is violently, continuously hurling its massive body directly at the acrylic glass, inches from Daughtry\'s face, roaring with deafening, primal fury. The vibrations shake the floor.\n* The Execution: The actor must perform this delicate, scientific, administrative task with absolute, terrifying, unbothered stillness. When the massive predator slams into the glass right in front of his eyes, Daughtry does not flinch. He does not blink. He does not step back. He simply checks his decibel meter, logs the noise, and continues his inspection. He places his bare palm flat against the glass as the panther claws frantically at the other side, feeling the vibration with the clinical detachment of a mechanic checking a running engine. This activity drills the core physical paradox of the character: existing inches away from pure, unadulterated, lethal chaos while maintaining the absolute, chilling serenity of total systemic control.',
      },
    ],
  },
  {
    number: '05',
    title: 'Discovering Psychology (Never Assigning It)',
    tag: 'EXPERIMENTAL SOVEREIGN ENCOUNTERS & POINT-OF-VIEW',
    objective:
      'We must test Daughtry\'s Hobbesian philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing an "evil CEO." We must force the actor into situations where his absolute sovereignty clashes violently with the irrational ideologies of the basin.',
    instances: [
      {
        id: 'INST-01',
        title: 'Instance 1 (The Eradication of the Contagion): Carly Marbles (024)',
        description:
          'Carly Marbles (024), the Architect of the Mob, has covertly set up one of her chaotic, neon-lit midnight pop-up markets in the massive, stadium-sized parking lot of a Daughtry\'s Leviathan truck stop. She has regressed hundreds of truckers into a frenzied, animalistic bidding war. Daughtry does not call the local police. He views her mob as an intolerable breach of the Social Contract and a relapse into the State of Nature.\n* Expected Behavior: Yelling through a megaphone, calling the cops, or arguing with Carly.\n* Discovered Behavior: A terrifying, cold, absolute application of the Sovereign\'s Sword. Daughtry stands on the glass-enclosed skybridge overlooking the parking lot. The actor\'s body settles into a state of heavy, relaxed, imperial command. He watches the chaotic mob below. He does not feel anger; he feels the cold necessity of sanitation. He casually taps a button on his radio, deploying his own heavily armed, riot-gear-clad private security forces. He watches with profound, icy satisfaction as his uniformed guards violently deploy tear gas and physically crush the crowd, driving them off his asphalt. He discovers the ecstatic, righteous joy of proving that the absolute Sovereign does not negotiate with anarchy; he eradicates it.',
      },
      {
        id: 'INST-02',
        title: 'Instance 2 (The Refusal of the Spectacle): Zap Applebrooke (004)',
        description:
          'Zap Applebrooke (004), the PR Architect, has arrived at Daughtry\'s corporate office. Zap offers a massive cross-promotional deal, wanting to sell Glopratchet inside the domes and run a soft, family-friendly ad campaign highlighting the "conservation" efforts of the menageries. Zap believes he can manage Daughtry with soft power and branding.\n* Discovered Behavior: Absolute, cosmic, visceral contempt. Confronted with Zap\'s reliance on PR, Daughtry feels the deep irritation of a wolf being offered a breath mint. Daughtry does not negotiate the brand deal. He leans forward over his massive desk, his voice dropping into a lethal, mechanical certainty: "You rule with illusions, Zap. You think pretty billboards and algorithms hold society together. They don\'t. When the grid fails, your marketing won\'t stop a starving man from slitting your throat. The only thing that maintains order is the primal, terrifying fear of violent death. I don\'t sell \'conservation.\' I sell the beast. I put the terror behind three inches of glass so they remember why they need me. Keep your sugar-water. I deal in heavy concrete." He discovers that he views public relations as the pathetic weapon of a coward who is too afraid to wield the sword.',
      },
      {
        id: 'INST-03',
        title: 'Instance 3 (The Nullification of Divine Law): R.C. Spurl (005)',
        description:
          'R.C. Spurl (005), the Rogue State Trooper, marches into Daughtry\'s flagship lobby. Spurl, operating on Carlyle\'s absolute moral law, has uncovered horrific labor abuses and the ruthless exploitation of undocumented cage-cleaners in the compound. Spurl attempts to arrest Daughtry, drawing his heavy revolver, demanding Daughtry face divine and legal justice for his sins against humanity.\n* Discovered Behavior: A sudden, chilling, bureaucratic invulnerability. Daughtry does not raise his hands. He does not call his guards. He views Spurl\'s "universal morality" as a dangerous, archaic hallucination. The actor must execute a slow, condescending smile. He opens a desk drawer, pulls out a massive, leather-bound binder of state-sanctioned operational licenses, liability waivers, and franchise agreements, and drops it on the desk. "There is no divine justice, Trooper. There is only the Sovereign, and the Sovereign determines what is legal. Every man who cleans my cages signed a contract surrendering his rights for a paycheck. The state legislature ratified my labor practices. I am the law on this asphalt. Put your gun away before you embarrass yourself. The Leviathan\'s paperwork always overrules the wrath of God." He discovers that the sheer, faceless weight of a signed contract is infinitely more powerful than a crusader\'s bullet.',
      },
    ],
    details: [
      {
        label: 'Point-of-View Work (The Internal Monologue)',
        content:
          'When Daughtry is walking the pristine, brightly lit concourse of his massive truck stop at 3:00 AM, watching hundreds of exhausted travelers eating, pumping gas, and buying souvenirs in perfect, orderly silence, what is his continuous, unspoken internal voice?\n\n* The Monologue: "Look at them. Perfect, obedient machines. If I turned off the lights and unlocked the doors to the predator domes, they would tear each other to pieces trying to escape. They are savages wearing cheap clothes. But under my lights, on my concrete, they are civilized. I provide the food. I provide the fuel. I provide the safety. In exchange, they give me their money and their total submission. The world outside this perimeter is a dying, rotting swamp full of disease and murder. I am the only thing holding the dark back. I am the architect of peace. And I will pave every inch of this miserable county until there is nowhere left for the wild to hide."',
      },
      {
        label: 'The Divergence List',
        content:
          'This catalogs where Daughtry\'s private dogma diverges from objective human reality--the structural engine of his dramatic vulnerability:\n\n* Daughtry believes his Hobbesian totalitarianism makes him a brilliant, objective savior of humanity. The truth is, his entire empire is a massive, untreated trauma response; he builds fortresses because he is profoundly, agonizingly terrified of his own total lack of physical or emotional resilience in the face of nature.\n* Daughtry believes his contracts and acrylic glass make him invincible. The truth is, the wild cannot be permanently caged. His reliance on mechanical systems leaves him entirely blind to the chaotic, irrational, un-modelable forces of the basin (like Snake Crotch or Camp Indians) that will eventually breach his perimeter.\n* Daughtry believes he has eradicated his own fear. The truth is, if he ever encounters a force that shatters the glass and forces him to actually face the feral beast without a barrier (like a true mystic), his authoritarian armor will instantly shatter, and the terrified, shivering coward underneath will be brutally exposed.',
      },
    ],
  },
  {
    number: '06',
    title: 'Deriving the Physical Choice',
    tag: 'BIOMECHANICS: THE LEVIATHAN\'S PLINTH & THE MECHANISTIC GLIDE',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the acrylic-testing activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is the physical anchor for absolute, mechanistic, totalitarian sovereignty?',
    details: [
      {
        label: 'The Physical Baseline: The Leviathan\'s Plinth and the Mechanistic Glide',
        content:
          'Daughtry\'s physical life is defined by extreme, unrelenting, agonizingly curated mass and frictionlessness. He completely rejects the erratic, prowling energy of the warlords or the heavy, sweat-stained slog of the laborers. He moves like a perfectly calibrated, multi-ton hydraulic press.\n\n* The Posture (The Leviathan\'s Plinth): The actor must center their energy deep in the chest and the base of the spine, creating a massive, immovable silhouette. He does not slouch. He does not shift his weight from foot to foot. When he stands, he plants himself like a Roman column. He occupies space with the absolute, unbending, frictionless authority of a monument. There is absolutely zero wasted kinetic energy in his body.\n* The Gait (The Mechanistic Glide): When he walks, he does not stomp or swagger. He glides. The actor must execute a smooth, perfectly regulated, continuous momentum. He walks through his compounds like a god touring his creation. He does not move out of the way for anyone; his employees and customers instinctively, physically part like water around the bow of a battleship to avoid his path.\n* The Ocular Reality (The Sovereign\'s Scan): Daughtry uses eye contact to suppress and control. The actor must drastically reduce their blink rate to almost zero. When someone speaks to him, he looks at them with the heavy, unreadable, crushing, unblinking clarity of a security camera. His eyes are dead, entirely devoid of empathy or mammalian warmth. He looks at people the way a man looks at a malfunctioning vending machine.\n* The Vocal Impediment (The Sovereign\'s Decree): He completely eradicates hesitation, questioning inflection, or emotional fluctuation from his voice. He never ends a sentence with a rising tone; every sentence is an absolute statement of fact. He speaks in a loud, resonant, perfectly modulated baritone. He does not yell; he projects with the terrifying, effortless acoustics of a man who is used to speaking through a public address system.',
      },
      {
        label: 'Drilling the Impediment',
        content:
          'The actor must practice delivering catastrophic, life-altering commands while physically navigating the profound constraint of absolute, mechanistic rigidity.\n\n* The Drill: The actor must engage in a high-stakes scene with a partner who is weeping, screaming, holding a weapon, and desperately refusing to sign a contract that will ruin their life.\n* The Impediment: The actor playing Daughtry must absolutely refuse to show the mammalian startle reflex or human empathy. They must maintain the Leviathan\'s Plinth. They must look at the weapon and the weeping partner and deliver a devastatingly precise, sociopathic breakdown of the legal and physical consequences of their defiance. The actor must use the Sovereign\'s Decree to calmly, ruthlessly dictate the terms of surrender, proving that the State is an impenetrable, emotionless armor.',
      },
      {
        label: 'The Portability Check',
        content:
          'Would this rigid, gliding, unblinking, commanding physicality work for Heckran Costello (066), the Corrupt Coroner who is also a man of sterile control?\n\n* The Test: No. Costello is a bureaucrat and a mortician. Costello\'s precision is medical and withdrawn. Costello stands perfectly straight, but he speaks in a hushed, clinical drone, operating in the shadows of the morgue. Daughtry is a Sovereign and a CEO. Daughtry\'s precision is expansive and authoritarian. Daughtry stands in the glaring neon lights, dictating reality with a booming baritone. Costello wants to quietly incinerate the weak; Daughtry wants to put a collar on the strong and charge admission. The physical choice is earned because it is uniquely rooted in Hobbes\'s theory of the absolute, public, undivided Sovereign.',
      },
    ],
  },
  {
    number: '07',
    title: 'Bringing It to Text and Partner',
    tag: 'TEXTUAL COLLISION: TOTALITARIAN SOVEREIGN VS. WILD INDEPENDENCE',
    objective:
      'We place this massive, gliding, totalitarian architecture into direct dramatic collision with its absolute philosophical and biological antithesis: the chaotic, desperate, emotional reality of the independent wild.',
    alert:
      'TEXTUAL INCIDENT // THE DICTION OF THE GUILLOTINE:\nDaughtry confronts the Zoo Owner holding a rusted shotgun with patient, terrifying warmth, processing the owner\'s cries of rights and freedom as the barking of a diseased dog.',
    quote:
      'You think that piece of rusted pipe makes you a free man. It doesn\'t. It just makes you a savage waiting to be killed by a bigger savage. Look at this place. You live in filth. Your animals are starving. You call this liberty? This is the abyss. I am offering you the only salvation you will ever see. Sign the contract. Surrender your land to the Leviathan. I will pave this mud. I will put your beasts in sterile cages. I will give you a paycheck, and you will never have to be afraid of the dark again. Put the gun down, before I let the bulldozers do my negotiating for me.',
    details: [
      {
        label: 'The Textual Encounter',
        content:
          'It is high noon in the dirt parking lot of a failing, independent, chaotic mom-and-pop roadside zoo. The cages are rusted, the animals are stressed, and the grass is overgrown. Daughtry has arrived with three massive, yellow Caterpillar bulldozers idling menacingly on the perimeter. The Zoo Owner, an exhausted, terrified man holding a rusted shotgun, stands between Daughtry and his property. Daughtry wants to eradicate this State of Nature. He intends to force the owner to sign a fifty-page franchise surrender contract, seize the land, euthanize the animals, and pave the dirt.',
      },
      {
        label: 'The Execution as Repetition',
        content:
          'The actor playing Daughtry must never deliver his lines as a typical greedy corporate villain or a shouting thug. He must process the Zoo Owner\'s desperate reliance on "freedom" and "independence" with microscopic, terrifying, philosophical precision, treating the owner\'s belief in liberty as a pathetic, hilarious, deeply insulting manifestation of a primitive savage.\nWhen the Owner screams about "his rights" and "his land," Daughtry must process his words as the barking of a stray dog. Every line Daughtry delivers must be a heavy, crushing, Hobbesian rejection of his reality. He speaks with the patient, terrifying warmth of an executioner explaining the mechanism of the guillotine.',
      },
      {
        label: 'The Specific Substitution',
        content:
          'For the actor playing Daughtry, the Zoo Owner cannot be treated simply as a rival businessman with a gun.\n\n* The Substitution: The actor must substitute the Zoo Owner for a filthy, diseased, rabid raccoon that has wandered into the lobby of a five-star hotel, foaming at the mouth, hissing at the concierge. Daughtry is the exterminator, calmly pulling on a pair of thick leather gloves, explaining to the raccoon that its existence is a health code violation.\nWhen the Owner levels the rusted shotgun at his chest, Daughtry does not flinch. He executes the Leviathan\'s Plinth, standing perfectly still in the dust, his hands resting easily at his sides. He looks at the gun, then looks the owner in the eye. He delivers his manifesto on the Social Contract in the booming Sovereign\'s Decree.',
      },
    ],
  },
  {
    number: '08',
    title: 'Verification and Correction',
    tag: 'CRISIS VERIFICATION: STRANGULATION & PHYSICAL ASSAULT',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie brawling when the feral reality violently breaches his sovereign perimeter.',
    alert:
      'PHYSICAL ATTACK PROTOCOL // ZERO DEFENSIVE RESISTANCE:\nWhen the zoo owner lunges and violently grabs Daughtry by the throat with both hands, Daughtry offers zero physical struggle, locking his cervical spine and executing a single microscopic nod to deploy four armed security contractors.',
    details: [
      {
        label: 'The Verification Check & The Failure Point',
        content:
          'During the confrontation, the Zoo Owner realizes that words and legal contracts will strip him of everything he loves. Driven to absolute, irrational, primal desperation by the CEO\'s cold eradication of his life\'s work, the Owner snaps. He executes a sudden, vicious, kinetic movement. He drops the shotgun, lunges forward across the dirt, and violently grabs Daughtry by the throat with both hands, screaming in pure, feral rage, attempting to physically strangle the architect of his destruction.\n\n* Did the physical choice survive? Did the actor maintain the Leviathan\'s Plinth? Did he gasp, claw frantically at the Owner\'s hands, throw a punch, or show physical terror?\n* The Failure Point: If the actor playing Daughtry flinches, engages in a frantic, sweaty wrestling match, cries out, or shows standard human adrenaline and panic, the entire architecture of the character has collapsed. If he fights like a normal man trying to survive an assault, he is just a brawler. He has abandoned the absolute superiority of the Sovereign.',
      },
      {
        label: 'The Correction (Rebuilding the Foundation)',
        content:
          'When the physical assault occurs, Daughtry\'s trauma response must be profoundly philosophical, dictatorial, and terrifyingly immovable, masking his internal physical cowardice by utilizing the absolute monopoly on violence provided by his State.\n\n* The Physical Rebuild: When the hands close around his throat, Daughtry\'s muscles must not contract into a defensive, struggling ball. He must instantly go completely, terrifyingly rigid. He offers zero physical resistance. The actor must lock their cervical spine, keeping their head perfectly still, staring blankly into the sweating, screaming man\'s face.\n* The Internal Shift: The physical assault is terrifying, but fighting back personally degrades the Sovereign. The Sovereign does not dirty his hands; the Sovereign deploys the sword.\n* The Execution: The actor must not blink. He does not struggle for air. He executes a single, microscopic, almost imperceptible nod of his head to the perimeter. Instantly, four heavily armed, uniformed Daughtry\'s Leviathan security contractors converge on the Owner. They violently, professionally, and ruthlessly strip the man off Daughtry, slamming him face-first into the dirt, driving their knees into his spine, zip-tying his wrists with crushing force.\n* The Result: Daughtry smoothly adjusts his collar. He breathes shallowly. He steps forward, looming over the weeping, pinned man in the dirt. He speaks over the sound of the idling bulldozers, his voice a low, terrifying absolute: "This is the State of Nature. Nasty, brutish, and short. You chose the mud. Now you get to die in it." The sheer, psychological ruthlessness of the CEO breaks the Owner\'s spirit. The choice is verified.',
      },
    ],
  },
  {
    number: '09',
    title: 'External Details, Last',
    tag: 'AESTHETICS: THE CORPORATE SAFARI & BRUTALIST OPULENCE',
    objective:
      'Only now, after the internal reality of the Leviathan\'s Plinth, the Sovereign\'s Decree, and the esoteric obsession with Hobbes are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to pristine, brutalist, corporate control, providing a shocking visual contrast to the filthy, rotting, biological reality of the swamp and the animals he cages.',
    cards: [
      {
        title: 'The Silhouette (The Corporate Safari)',
        content:
          'He completely rejects the denim and camouflage of the basin, but also rejects the soft, pastel seersucker of Zap Applebrooke. He wears immaculate, high-end, tailored, tactical-corporate wear. Crisp, heavy-cotton, short-sleeve button-down shirts in stark white or slate gray, paired with pristine, dark tactical trousers. The clothing is rugged but entirely unworn, projecting a bizarre, sterile "safari" aesthetic.',
        subtext: 'STARK WHITE / SLATE GRAY TAILORED TACTICAL-CORPORATE WEAR',
      },
      {
        title: 'The Hardware (The Chains of Office)',
        content:
          'He wears a heavy, brushed-steel luxury watch. His tie clip (when wearing a tie for board meetings) is custom-made solid silver, shaped subtly like the bars of a cage. He carries no weapons; his radio clipped to his belt, directly connecting him to his security forces, is his sword.',
        subtext: 'BRUSHED-STEEL CHRONOMETER // SOLID SILVER CAGE-BAR TIE CLIP',
      },
      {
        title: 'The Grooming',
        content:
          'His hair is cut with severe, geometric precision, perfectly styled with high-end pomade, not a single strand out of place. His skin is deeply tanned from touring his properties, but flawless. He is immaculately clean-shaven.',
        subtext: 'GEOMETRIC PRECISION // FLAWLESS DEEP TAN // CLEAN-SHAVEN',
      },
      {
        title: 'The Olfactory Reality',
        content:
          'The actor must project the distinct, heavy, suffocating scent profile of the character. Daughtry does not smell of the swamp, animal musk, or sweat. He smells overwhelmingly of sharp, industrial floor bleach, the metallic tang of electrical ozone from the neon signs, expensive leather car interior, and a crisp, sterile, high-end cedar cologne. He smells like a newly constructed hospital wing.',
        subtext: 'INDUSTRIAL FLOOR BLEACH // ELECTRICAL OZONE // CEDAR COLOGNE',
      },
    ],
    details: [
      {
        label: 'Wardrobe and Aesthetics Summary',
        content:
          'Every external detail screams of a man who has aggressively, violently insulated himself from the biological, historical, and feral horrors of the environment he exploits, wrapping himself in the sterile, unyielding armor of concrete and contracts to avoid being touched by the wild.',
      },
    ],
  },
  {
    number: '10',
    title: 'Never Actually Finished (The Catalyst of the Void)',
    tag: 'THE CATASTROPHIC STRUCTURAL COLLAPSE (CRUCIBLE WITH ADINCE LOUVIN 054)',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Prometheus Postmodern Daughtry, the ultimate crucible is not a violent confrontation with a rival zookeeper, a feral mob, or a state trooper--he has the legal contracts and the private army to pave over all of them. His crucible is an encounter with an entity who can see entirely through his massive, insulated, Hobbesian architecture and expose the terrified, shivering, desperately cowardly man hiding behind the acrylic glass.',
    alert:
      'CRUCIBLE COLLAPSE // SUBSTATION OF THE CRUCIBLE:\nDaughtry brings a spider-webbed, claw-gouged block of 3-inch acrylic glass to Adince Louvin (054). Looking through the Swedenborgian Doctrine of Correspondences, Adince exposes the cosmic cowardice masking behind the concrete fortress.',
    quote:
      'There is no great sovereign here, Prometheus. There is no triumph over the wild. This scratched glass, your concrete domes, your armed guards... they aren\'t the architecture of a savior. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of your own soul. You build these cages and you lock these beasts away because you are so profoundly, unspeakably terrified of the feral, violent, chaotic animal that lives inside your own heart. You think if you can pave over the swamp, you can pave over the darkness inside yourself. But you can\'t. The beast is already inside the perimeter. You aren\'t the architect of civilization, child. You are just a desperately lonely, shivering coward, locked inside a concrete bunker of your own making, terrified that one day the glass is going to break, and you will finally have to look in the mirror and see the monster staring back.',
    details: [
      {
        label: 'The Ongoing Crucible',
        content:
          'What happens when Prometheus Postmodern Daughtry, the CEO of the Leviathan, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nDaughtry, driven by a rare, agonizing moment of systemic panic after a massive, 600-pound black panther manages to severely scratch and spider-web the supposedly indestructible three-inch acrylic glass of his flagship dome, visits the railway substation of The Crucible in the dead of night. He brings Adince the massive, heavy, gouged block of the damaged acrylic glass. He drops it heavily on her anvil. He demands that Adince appraise its structural failure. Daughtry expects Adince to marvel at the deep, terrifying, physical force of the feral beast. He wants the mystic to confirm that the glass failed because the State of Nature is inherently demonic, validating his belief that the wild must be violently suppressed.\n\nBut Adince Louvin does not flinch from the gouged glass or the commanding CEO. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the pristine tactical shirt, past the silver tie clip, past the theory of Thomas Hobbes, straight through the scratched acrylic, and into Daughtry\'s eyes.\n\nThe actor playing Daughtry must allow his entire, massive, totalitarian, architectural fortress to be systematically, utterly obliterated in this beat.\n\nAdince does not look at the Sovereign with awe or anger. She looks at him with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his manicured hands entirely, and gently rests her bare, warm palm directly against the deep, feral claw-marks carved into the clear acrylic block. She tells him the terrifying, clinical truth.',
      },
      {
        label: 'The Total Biomechanical Collapse',
        content:
          'The actor playing Daughtry must allow the Leviathan\'s Plinth and the Sovereign\'s Scan to experience a total, catastrophic structural collapse.\nIf Daughtry simply sneers, quotes a legal contract, and walks out, the performance is dead. The scene fails.\nThe actor must let the unshakeable, perfectly vertical, monumental spine slowly, involuntarily cave inward under an astronomical, existential weight. The cold, dead, commanding eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady hands tremble violently as they reach up, not to push the mystic away, but to frantically, desperately clutch at his own chest, as if the panther\'s claws have just ripped straight through his ribs.\n\nFor the first time in his existence, Daughtry must look at another human being and realize that the Social Contract has failed. The concrete is an illusion. The terrified, feral human is exposed.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the booming decree of a CEO, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, emotional reality. He stumbles backward, abandoning the scratched acrylic on her anvil, fleeing the substation not as a triumphant apex predator of the asphalt, but as a shattered, weeping ghost who has finally realized that all the concrete and all the glass in the world cannot cage a man\'s own fear of himself.\n\nThe character is never finished. Prometheus Postmodern Daughtry remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken dictator standing in the center of a brightly lit truck stop, staring at a caged animal, desperately trying to lock the door so he never has to face the terrifying, beautiful wilderness of his own soul.',
      },
    ],
  },
];
