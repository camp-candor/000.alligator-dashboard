import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '020',
  code: 'DOSSIER 0020',
  role: 'THE WILDCAT WHEELMAN / THE SCAVENGER MECHANIC',
  department: 'INDEPENDENT AERIAL CONTRABAND // CYPRESS BRAKE HANGAR',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 020',
  status: 'STATUS: ACTIVE HARDWARE SOVEREIGN // THE ETHICS OF MANUAL COMPETENCE // REJECTS DIGITAL DRM',
  name: 'THE PILOT',
  title: '020: THE PILOT',
  subtitle:
    'THE WILDCAT WHEELMAN / THE SCAVENGER MECHANIC | PHILOSOPHY: MATTHEW CRAWFORD (THE ETHICS OF MANUAL COMPETENCE)',
  systemId: 'MECH-CRAWFORD-020-SOVEREIGN',
  subJurisdiction: 'WIREGRASS BASIN // UNREGISTERED LOW-ALTITUDE AIRSPACE',
  threatToBiology: 'HARDWARE INSURGENCY & BIOLOGICAL CIRCUIT COLLAPSE',
  threatToBiologyDetails: {
    summary:
      'The Pilot represents absolute tactile sovereignty in defiance of the corporate knowledge economy. Flying a rusted, hot-rodded utility sled with tandem ducted fans, he operates not out of cinematic bravado but out of an agonizing biological necessity--compensating for a lightning-fried nervous system through total mastery over physical mechanics.',
    dimensions: [
      {
        vector: 'THE ETHICS OF MANUAL COMPETENCE',
        altheusserianConcept: "Crawford's Anti-Black Box Critique (2009)",
        content:
          'Matthew Crawford argues that modern society deliberately designs machines as sealed "black boxes"--digitally locked and unrepairable--to transform self-sufficient citizens into helpless, infantilized consumers. To the Pilot, the ability to open the hood, strip a wire, and fix your own machine is the only true sovereignty a human being can possess against corporate monopolization.',
      },
      {
        vector: 'HARDWARE SECESSION & HYBRID TORQUE',
        altheusserianConcept: 'Analog Sovereignty vs. Digital DRM Geofences',
        content:
          'He flies an unregistered, hybrid-electric heavy-lift utility airframe equipped with tandem ducted fans and a high-compression micro-turbine generator running on raw diesel or 180-proof moonshine. Bypassing corporate firmware handshakes with flea-market soldering and raw copper leads, he recognizes only topography, hydrology, and mechanical torque.',
      },
      {
        vector: 'THE LIGHTNING TRAUMA & EPISODIC TREMOR',
        altheusserianConcept: 'Compromised Biology vs. Flawless Engineering Schematics',
        content:
          'Struck by atmospheric lightning at age nine while holding a steel wrench, millions of volts rewired his vascular and nervous system with branching Lichtenberg figures. Trapped inside a biological machine that unpredictably short-circuits with an electrical tremor in his right hand, he fixes engines to compensate for a body he can never repair.',
      },
    ],
  },
  operativeFunction:
    'Unregistered Low-Altitude Med-Evac, Contraband Logistics, and Analog Hardware Sovereignty',
  apparatusAlignment:
    'The Ethics of Manual Competence / Tactical Physical Sovereignty (Matthew Crawford, Shop Class as Soulcraft)',
  pathologicalDefense:
    'Obsessive Mechanical Control Masking Biological Helplessness, Unmedicated Spinal Agony, and Lightning Trauma',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING PULSE',
    value: '52 - 58 BPM',
    subtext: 'High-G Bradycardia / Suppressed Pain Tolerance',
    status: 'nominal',
  },
  {
    label: 'NEUROLOGICAL TREMOR',
    value: 'INTERMITTENT STUTTER',
    subtext: 'High-Frequency Spasm / "Ghost in the Wire"',
    status: 'alert',
  },
  {
    label: 'LUMBAR VERTEBRAE',
    value: 'L4-L5 COMPRESSION',
    subtext: 'Guarded Spine / Rejection of Chemical Analgesics',
    status: 'nominal',
  },
  {
    label: 'AUDITORY PROFILE',
    value: '8.5 kHz TINNITUS',
    subtext: 'Atmospheric Lightning & Turbine Ringing / Tinnitus Squint',
    status: 'active',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'MANUAL_COMPETENCE',
    state: 'SOVEREIGN',
    protocol: "Crawford's Tactile Sovereignty",
    active: true,
  },
  {
    token: 'BLACK_BOX_BYPASS',
    state: 'OVERRIDDEN',
    protocol: 'Hardware Jailbreak / Solenoid DRM Erasure',
    active: true,
  },
  {
    token: 'EPISODIC_TREMOR',
    state: 'INTERMITTENT',
    protocol: 'Lightning-Induced High-Frequency Nerve Stutter',
    active: true,
  },
  {
    token: 'SPINAL_GUARDING',
    state: 'UNMEDICATED',
    protocol: 'Rigid Lumbar Protection & Concrete Floor Decompression',
    active: true,
  },
  {
    token: 'SOVEREIGNTY_DEFENSE',
    state: 'SUICIDAL',
    protocol: 'High-Voltage Ignition Coil Detonation Threat',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'SIMO BEEING',
    recordId: '002',
    role: 'FERAL CODER / SILICON-BRED KIN',
    quote:
      'He looks at a microchip like it\'s black magic and calls me an illiterate child because I don\'t wrap my wires in rubber. He thinks a five-ton hunk of iron is more real than a neural network. He\'s an ape with a wrench, dying of his own broken nerves.',
  },
  {
    name: 'ZAP APPLEBROOKE',
    recordId: '004',
    role: 'PR ARCHITECT / THROTTLE-LOCK CORP',
    quote:
      'A hardware pirate operating an illegally modified airframe in violation of three dozen regional patents. He refuses authorized service, bypasses our security governors, and flies medical contraband through restricted corridors. He\'s a liability to our entire supply chain monopoly.',
  },
  {
    name: 'JOHNNY WALKMAN',
    recordId: '033',
    role: 'THE BIG-RIG KNIGHT / ASPHALT NOMAD',
    quote:
      'I know that look in a man\'s eyes when he steps out of a cab. He don\'t look at the sky because he loves flying; he looks at the sky because the ground hurts his back too damn much. He trusts the turbine because his own hands shake, and a machine won\'t lie to you about when it\'s going to fail.',
  },
  {
    name: 'DANGOTE SAGE',
    recordId: '029',
    role: 'REGIONAL DIRECTOR / DEPT OF NATURAL RESOURCES',
    quote:
      'You cite zoning laws, flight corridors, and federal transponder mandates, and he wipes a greasy rag on his jeans and tells you the bird runs on diesel, not paper. He built his alternator from a tractor and filed the injectors by hand. You cannot regulate a man who has seceded from the physical grid.',
  },
  {
    name: 'ADINCE LOUVIN',
    recordId: '054',
    role: 'MYSTIC STRUCTURAL ENGINEER / THE CRUCIBLE',
    quote:
      'You aren\'t a rebel of the sky, child. You are just a desperately lonely, exhausted man, covered in grease, tightening bolts in the dark so you don\'t have to admit how much it hurts to be human.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE SCAVENGER MECHANIC & THE ETHICS OF MANUAL COMPETENCE',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and historical reality. The actor must entirely discard the myth of the "clean machine." The Pilot is a man actively drowning in a sea of rust and proprietary firmware, fighting tooth and nail for the right to turn a wrench.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* The Pilot lives entirely off the grid in a hidden, open-sided pole barn tucked deep inside a remote cypress brake. It is not a high-tech lair; it smells of sun-baked mud, spilled diesel, and the sour vinegar stench of boiling battery acid.\n* He flies an unregistered, hybrid-electric heavy-lift utility airframe. To a county deputy, it looks like a beat-up, mass-produced agricultural cargo drone. Beneath the drab skin, it is a hot-rodded masterpiece of scavenged engineering, utilizing tandem ducted fans and a high-compression micro-turbine generator that can run on raw diesel or 180-proof moonshine.\n* His body is visibly marked by the lightning strike. Pale, branching, fractal-like burn scars (Lichtenberg figures) crawl up his right forearm and across his shoulder, mapping the exact path the electricity took through his vascular system.\n* He suffers from chronic, agonizing lower-back compression from years of high-G, hard-impact evasive flying. He completely rejects painkillers. To survive the excruciating spasms after a run, he is forced to lie perfectly flat on the freezing, oil-stained concrete of the barn floor, relying purely on gravity and grit to un-kink his locked vertebrae.\n* The neurological tremor in his hand is intermittent. It turns on and off. He never knows when the biological spark will hit, adding a layer of permanent, exhausting hyper-vigilance to his life.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* The Pilot believes that institutional authority (corporations, state zoning boards, DRM geofences) exists purely to make people helpless. A man who cannot repair his own engine is a slave to the man who holds the warranty.\n* He believes that physical borders and airspace regulations are fictions. He recognizes only topography, hydrology, and the absolute limits of mechanical torque.\n* He believes his physical body is a failing, defective machine. The lightning strike ruined his "code." The unpredictable, episodic trembling of his hands and the ringing in his ears are humiliating reminders that his biology is fundamentally compromised.\n* He views manual labor not as a burden, but as the ultimate moral anchor. The physical world is honest; a stripped bolt will not lie to you, and a loose wire cannot be reasoned with. It demands truth.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HIM',
        content:
          '* Simo Beeing (002): The Silicon-Bred Kin views the Pilot as a lumbering, illiterate ape, mocking his physical labor as an intellectual failure trapped in meat.\n* Zap Applebrooke (004): The PR Architect views the Pilot as a dangerous, unpredictable, low-level nuisance--a hardware pirate actively undermining corporate monopolies on transport and logistics.\n* Johnny Walkman (033): The Big-Rig Knight views the Pilot with deep, invading empathy, sensing the vibrating loneliness of a man who trusts machines entirely because his own biology arbitrarily betrays him.',
      },
    ],
    alert:
      'THE GAP (THE ENGINE OF THE CHARACTER):\nThe Pilot believes he is a sovereign, self-sufficient rebel--a man who has achieved total independence from the Managerial State by mastering the physical universe. The reality--the tragic, profoundly buried gap the actor must navigate--is that his obsession with mechanical sovereignty is a massive trauma response to his total lack of biological sovereignty. Because the lightning strike arbitrarily, violently ruined his nervous system without his permission, leaving him with an unpredictable tremor, he is obsessed with controlling engines. He fixes broken machines because he is desperately, agonizingly trying to compensate for the fact that he is trapped inside a broken body. He flies the most dangerous routes in the basin not for the thrill of the wind, but because when he is in the air, merged with a machine he built with his own two hands, he commands the physics of the universe, and for a few fleeting moments, he finally feels whole.',
    incidentFile: 'THE GAP // STRUCTURAL ENGINE OF PERFORMANCE',
  },
  {
    number: '02',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'THE COPPER BYPASS & THE SHORT-CIRCUITED NERVE',
    objective:
      'We must translate the esoteric, macro-scale concept of Crawford\'s mechanical ethics into a specific, high-stakes, actionable beat. Mechanical engineering cannot be acted abstractly; it must be grounded in immediate, humiliating physical friction.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is 2:00 PM in the suffocating heat of the cypress-brake hangar. The Pilot is lying on an overturned drywall bucket. His flight rig is grounded due to a proprietary, digital lock-module on the ignition solenoid that requires a corporate "handshake" ping to allow the engine to start. He has thirty minutes before he misses a critical, life-saving medical smuggling run for a local clinic.\nIn this exact beat, the Pilot wants to successfully solder a raw copper bypass lead directly onto the micro-pins of the corporate circuit board, using a cheap, flea-market soldering iron. His objective is to physically short-circuit the corporate governor, bypass the digital lock, and prove that his manual, analog competence is stronger than their billion-dollar digital cage. He wants to force the engine to turn over using nothing but hot metal and his own will.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'The Pilot\'s own humiliating, unpredictable biology. His hands have been steady all morning. But right as he lines the thin silver wire up with the microscopic copper terminal, the "ghost in the wire" wakes up. His right hand violently, rhythmically twitches. The molten drop of solder rolls off the terminal, hits the red dirt, and hardens into a worthless gray ball. The obstacle is a short-circuited human nervous system suddenly betraying the mind of a master mechanic at the exact moment of critical execution.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* From the Digital Lock-Module: The Pilot needs absolute submission. He relates to the little black plastic box not as a part, but as a malicious, arrogant corporate warden that is actively trying to castrate his freedom.\n* From the Corporate Firmware: He relates to the digital patches and geofences with deep suspicion and resentment. He views the code as dark magic--an invisible prison designed by cowards who are afraid to get their hands dirty.\n* From His Own Hands: This is the most crucial relationship. He hates his hands. He relates to his trembling fingers as a hostile, alien entity. They are the permanent, physical echo of the lightning bolt, constantly reminding him that he is damaged goods.',
      },
    ],
  },
  {
    number: '03',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE MAGIC IF & THE CRUCIBLE EXERCISE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man whose mind is a flawless engineering schematic, but whose body is a glitching, corrupted shell. The actor must completely eradicate the instinct for "smooth" or "cool" movement.',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          '* If I genuinely, physically believed that the ability to fix a machine was the only thing separating a free man from a slave--if I viewed a "Warranty Void if Removed" sticker as an act of literal, tyrannical violence against my soul--how would I look at a broken engine? I would not look at it as a chore. I would look at it as a battlefield. Opening the hood would be a holy act of defiance.\n* If I had twenty million volts of atmospheric electricity blasted through my spine when I was nine years old, what would silence sound like? Silence wouldn\'t exist. My baseline reality would be a continuous, high-pitched, maddening electrical whine in my ears, making my teeth ache. The physical sensation is a constant, low-grade, buzzing overstimulation that makes me want to snap at anyone who speaks too softly.\n* If my lower back was so compressed from hard landings that the pain was blinding, and I absolutely refused to take a single pill to numb it, how would I survive? I would just eat the pain. The physical sensation is a permanent, hot iron spike wedged between the L4 and L5 vertebrae. Every movement requires a pre-calculated budgetary expense of agony. I am a machine operating past its redline, and I am the only mechanic who can keep myself running.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE): THE TREMOR THREAD',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with mechanical frustration and the humiliation of episodic biological failure.\n* The Exercise: The "Tremor Thread." The actor is placed in a heated rehearsal room (or wears a heavy winter coat to induce sweating). Given a needle with an extraordinarily small eye, a spool of frayed thread, and a pair of thick, oily work gloves.\n* The Task: The actor must successfully thread the needle ten times in a row.\n* The Biological Constraint: The actor performs an extreme, exhausting physical task (holding heavy weights straight out or rapid pushups) until their arms are visibly shaking with muscle fatigue.\n* The Psychological Condition: Thread the needle while hands are uncontrollably shaking without screaming, throwing the needle, or blaming tools. Force slow breathing, biologically commanding misfiring nerves to behave, waiting for the tremor to pass. Dropping the thread, closing eyes, and feeling the crushing desire to lie on the concrete and give up establishes the baseline of the Compromised Pilot.',
      },
    ],
  },
  {
    number: '04',
    title: 'PHYSICAL GROUNDING',
    tag: 'THE UNDERCARRIAGE WRENCH & CONCRETE DECOMPRESSION',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, unglamorous, and greasy reality of practical engineering, providing a stark contrast to the slick, cinematic image of an aviator.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY: UNDERCARRIAGE TORQUE',
        content:
          'The Pilot is lying flat on his back on a grease-slicked wooden mechanic\'s creeper, wedged beneath the heavy, dripping undercarriage of the utility airframe.\n* The Task: He is using a heavy, rusted pipe wrench to manually torque down a stripped, leaking hydraulic manifold on the ducted-fan assembly. He must apply massive, sustained rotational force to the wrench while fighting the awkward, confined angle of the hull.\n* The Physical Constraints: The space is incredibly tight; he cannot use his full leverage. Toxic hydraulic fluid is dripping slowly onto his face and collar. The wrench is heavy. Most importantly, his lower back is locked in a tight spasm, and his right hand is vibrating with a sudden flare-up of the neurological tremor.\n* The Execution: The actor must perform this grueling, heavy-duty mechanical task with grim, exhausted perseverance. He does not grunt like an action hero; he exhales a sharp, hissing breath through his teeth with every pull of the wrench. To combat the intermittent tremor, he must physically pin his shaking right elbow against the concrete floor to stabilize the joint, using his body mechanics to bypass his nerve damage until the shaking subsides.',
      },
      {
        label: 'THE RECOVERY: GRAVITY AND CONCRETE',
        content:
          'When he finishes the torque, he must slowly, gingerly slide himself out from under the craft. He does not pop up. He slides off the creeper and lies absolutely flat on his back on the cold, oil-stained concrete of the barn floor. He closes his eyes and lies motionless for a full minute, letting the absolute rigidity of the floor and the pull of gravity agonizingly decompress his locked spine. This activity establishes the core physical paradox: executing high-stress, technical physics with a body that is actively falling apart, managing the pain through sheer, unmedicated endurance.',
      },
    ],
  },
  {
    number: '05',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'CONFRONTATIONS WITH CODE & THE STATE',
    objective:
      'We must test the Pilot\'s practical, anti-authoritarian psychology against unpredictable, highly stressful stimuli across multiple, varied partner encounters. We must force the actor into situations where his mechanical sovereignty clashes violently with the ideologies and digital supremacy of the basin.',
    instances: [
      {
        id: 'SIMO_BEEING_ENCOUNTER',
        title: 'INSTANCE 1: THE DIGITAL INSULT (SIMO BEEING // 002)',
        description:
          'At an abandoned weigh station, the Pilot trades smuggled server processors for Simo\'s turbine firmware patch--delivered on a USB drive with a bare, uninsulated dongle inside a cut soda can bridged with raw wire and hot glue. Expected: fatherly rage or shouting. Discovered Behavior: deep, sandpaper-dry exhaustion. Settles into a defeated slump, delivering lines with weary condescension: "You didn\'t even put heat-shrink on the leads, Simo. You think code keeps you in the air. Code doesn\'t stop a 12-volt arc from welding itself to the chassis block. One hard turn through the pines and this shorts against the firewall. It\'ll kill the turbine." When Simo sneers that the logic is flawless, the Pilot discovers genuine pity: the boy\'s digital brilliance makes him blind to the physical world, and that blindness will eventually kill him.',
      },
      {
        id: 'DANGOTE_SAGE_ENCOUNTER',
        title: 'INSTANCE 2: THE AUTHORITY\'S JURISDICTION (DANGOTE SAGE // 029)',
        description:
          'Director Sage arrives at the cypress-brake hangar with two synchronized Drone Wardens, citing federal geofences, zoning violations, and transponder laws to demand encryption keys. Expected: panic, legal argument, or reaching for a weapon. Discovered Behavior: absolute, laconic mechanical boredom. Slowly wipes grease with a red shop rag, looking at Sage\'s uniform as a man who has never fixed his own sink: "You\'re reading me code numbers, Director. You think drawing a line on a map makes you the boss of the dirt. My bird doesn\'t run on your zoning laws. It runs on diesel and torque. You want the keys to this machine? I built the alternator out of a tractor and I filed the fuel injectors by hand. You wouldn\'t even know how to prime the pump. You can tow it, but you can\'t fly it. Your state is just a fragile little box, and I hold the wrench that opens it."',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          '"Keep the nose level. Read the wind off the Spanish moss. The battery bank is running hot; I can smell the ozone cooking off the inverter. Just three more miles. Down there, they are all trapped. They buy machines they aren\'t allowed to open. They pay a corporation for permission to start their own cars. They are slaves to a black box. But up here, there are no boxes. Every wire in this hull is mapped in my head. I know exactly how much torque the tail-rotor drive can take before the shear-pin snaps. The lightning fried my nerves, it made me a glitch, but it couldn\'t fry my mind. I am the only one who understands how the pieces fit together. When the grid fails, when their servers crash and their passwords stop working, they are all going to starve in the dark. But my engine will still turn over. Because I own the spark."',
      },
      {
        label: 'THE DIVERGENCE LIST (DOGMA VS. OBJECTIVE REALITY)',
        content:
          '1. The Pilot believes his mechanical self-sufficiency makes him entirely independent of society. The truth is, his airframe relies entirely on hijacked digital code and high-tech corporate salvage; he is completely tethered to the modern supply chain, he just accesses it through the back door.\n2. The Pilot believes the lightning strike ruined his biology but left his soul pure. The truth is, his obsession with the lightning strike is a psychological crutch to avoid dealing with the fact that he is aging, exhausted, and desperately lonely.\n3. The Pilot believes he flies to prove his sovereignty. The truth is, he flies because the moment his skids touch the ground, the excruciating physical pain in his spine and the humiliating, random tremor in his hands return to haunt him. He is addicted to the cockpit because it is the only place he doesn\'t feel broken.',
      },
    ],
  },
  {
    number: '06',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE GUARDED SPINE & THE EPISODIC TREMOR',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the undercarriage wrenching activity to isolate the biomechanical architecture of the character.',
    cards: [
      {
        title: 'THE POSTURE (THE GUARDED SPINE)',
        content:
          'Permanent, protective rigidity in the lumbar region. Never bends at the waist to pick something up; squats, keeping back entirely straight to avoid triggering spasms. Sits with ginger, agonizing slowness, bracing weight on arms like a man carrying an 80-pound pane of glass strapped to his spine. Relies on gravity and cold concrete to reset bones without painkillers.',
        subtext: 'Biomechanics: Rigid Lumbar Protection / Zero Bending',
      },
      {
        title: 'THE GAIT (THE ASYMMETRICAL SLOG)',
        content:
          'Because his back is locked and his knees have absorbed thousands of hard landings, his walk is a heavy, asymmetrical, uneven slog. He drags his right heel slightly. He does not swagger. He moves with the brutal, economic efficiency of an old wolf that knows exactly how many steps it has left in its joints.',
        subtext: 'Locomotion: Right-Heel Drag / Wolf Conservation',
      },
      {
        title: 'THE HANDS (THE EPISODIC TREMOR)',
        content:
          'Not constant. Maintains rock-steady hands for hours--holding coffee without a ripple or setting a spark-plug gap with microscopic precision. But randomly, triggered by adrenaline or biological misfire, the tremor hits: a rapid, vibrating, electrical twitch in the right hand lasting thirty seconds. Mortified, he hooks his thumb into his belt loop or presses his palm against steel to physically ground the nerves.',
        subtext: 'Neurology: High-Frequency Intermittent Electrical Stutter',
      },
      {
        title: 'THE VOCAL IMPEDIMENT (THE TINNITUS SQUINT)',
        content:
          'From severe turbine and lightning hearing damage, speaks slightly louder than necessary in a raspy, dry voice from swallowing metal dust. When someone speaks, subconsciously tilts his "good" ear toward them and squints his eyes in deep concentration to filter voice out from the permanent high-voltage ringing in his skull.',
        subtext: 'Phonation: Dry Metal Dust Raspy / Good-Ear Tilt',
      },
    ],
    details: [
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'The actor stacks dominoes or builds a house of cards with rock-steady precision. At a sudden finger snap, execute the Neurological Tremor in the dominant hand. The rule: absolute refusal to curse, ask for help, or admit weakness. Stop, close eyes, take a slow hissing breath, ground hand against hip, wait for the tremor to pass, delivering dialogue about sovereignty while quietly, desperately fighting rebellious biology.',
      },
      {
        label: 'THE PORTABILITY CHECK (PULPWOOD MCQUIAG // 018)',
        content:
          'Would this rigid-spined, intermittently trembling physicality work for Pulpwood McQuiag (018), the Agrarian Traditionalist? No. Pulpwood is Saturnian, rooted, slow like an ancient tree comfortable in the dirt, hoarding matter. The Pilot is corrupted and kinetic--a malfunctioning machine fighting his own nervous system. Mountain stillness vs. the tension of a man trying not to snap his own spine.',
      },
    ],
  },
  {
    number: '07',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'THE DIRT ROAD ENCOUNTER // VOIDING THE WARRANTY',
    objective:
      'We place this scarred, enduring, fiercely sovereign architecture into direct dramatic collision with its absolute philosophical and mechanical antithesis: the sterile, frictionless, hyper-individualized machine of the corporate Leviathan.',
    quote:
      'You think because you bought a patent, you own the metal. You don\'t. A machine belongs to the man who knows how to tear it down and put it back together. You design these black boxes, you lock the hoods, and you tell the world they aren\'t smart enough to fix their own lives so they have to rent their freedom from you. I stripped your digital locks out with a pair of wire cutters. I voided your warranty because your warranty is a cage. You can sue me, you can arrest me, but you are not touching my engine.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER',
        content:
          'The Pilot lands on a remote dirt road during a medical supply run. A black corporate SUV pulls up. A high-level logistics enforcer for Zap Applebrooke (004) steps out with a tablet, announcing Throttle-Lock Corporation bought the patent to the micro-turbine and retroactively activated a digital geofence--demanding the aircraft be submitted to corporate technicians to be "restored to factory settings and locked" under threat of federal piracy charges.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'The actor must substitute the enforcer for a soft, manicured, deeply incompetent child standing in the middle of a burning house, holding a piece of paper, demanding that the Pilot sign a waiver before he is allowed to use the fire extinguisher. Leaning his stiff back against the helicopter skid, hooking his thumb into his belt loop, the Pilot delivers his defense of manual sovereignty with terrifying, warm sincerity.',
      },
    ],
  },
  {
    number: '08',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'THE COIL HOSTAGE & SURVIVAL OF THE ARCHITECTURE',
    objective:
      'Nothing built in isolation is proven until it survives physical and psychological contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie survival instincts when real, overwhelming violence threatens his existence.',
    details: [
      {
        label: 'THE VERIFICATION CHECK',
        content:
          'The enforcer snaps his fingers. Four heavily armed corporate security contractors step out of the SUV, racking rifle slides, targeting lasers at the Pilot\'s chest. A corporate technician holding a diagnostic laptop steps forward to plug in and digitally brick the engine. The enforcer gives five seconds to step away.\n* Failure Point: If the actor gasps, raises hands in a frantic block, stumbles back, draws a weapon for a shootout, or shows adrenaline, the architecture collapses. If he fights or cowers to survive, mechanical sovereignty is a lie.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          '* The Physical Rebuild: Massive physiological relaxation. Guns are not the threat; the digital cord attempting to violate his engine is the existential terror.\n* The Execution: Radiant, terrifying smile of defiance. Takes a heavy asymmetrical step backward, leaning into the open engine cowling. Reaches into the wiring harness with his bare hand. The tremor hits violently. Wrapping shaking fingers around the raw copper high-voltage ignition coil, he speaks in a hypnotic, gravelly cadence:\n"You want to plug in your computer? Go ahead. But the second that cord touches my port, I\'m ripping this coil out by the roots. The turbine will flood with raw jet fuel, the igniter will spark against the chassis, and this entire clearing is going up in a two-thousand-degree fireball. I will burn this bird to ash and take us all to hell before I let you put a digital padlock on my engine. Your move, suit."\n* Result: The enforcer and technician hesitate and step back, paralyzed by psychotic mechanical devotion. Choice verified.',
      },
    ],
  },
  {
    number: '09',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'LICHTENBERG SCARS & THE OLFACTORY REALITY',
    objective:
      'Only now, after the internal reality of the Guarded Spine, the Episodic Tremor, and the obsession with Matthew Crawford are permanently locked into the body, do we apply the external aesthetic of the Wiregrass basin.',
    cards: [
      {
        title: 'THE BASE LAYER',
        content:
          'Faded, heavy denim jeans, permanently stained at knees and thighs with black lithium grease and hydraulic fluid. Heavy canvas work shirt unbuttoned at the top, built for crawling under four tons of steel.',
        subtext: 'Shop Uniform: Grease-Impregnated Denim & Canvas',
      },
      {
        title: 'THE SCARS (THE MARK OF GOD)',
        content:
          'Visible skin on right forearm and neck: pale, branching, reddish-white Lichtenberg figures crawling across skin like frozen lightning bolts--a constant, terrifying visual reminder of the electricity that corrupted his nervous system.',
        subtext: 'Dermatology: Vascular Lichtenberg Fractal Burn Figures',
      },
      {
        title: 'THE BOOTS',
        content:
          'Massive steel-toed engineer boots, scuffed and caked with white limestone dust and black mud of the basin, anchoring his heavy, pained gait to the earth.',
        subtext: 'Footwear: Heavy Steel-Toed Engineer Leather',
      },
      {
        title: 'THE OLFACTORY REALITY',
        content:
          'Unburned jet fuel, hot aluminum, scorched synthetic oil, cheap black coffee, and the sharp, undeniable scent of atmospheric ozone--a lingering phantom smell from the lightning strike. He smells like a functioning engine in a dying world.',
        subtext: 'Olfactory: Ozone, Kerosene, Synthetic Oil, Stale Coffee',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE COLLAPSE AT THE CRUCIBLE // ADINCE LOUVIN (054)',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis tested against the Dark Matrix. The Pilot\'s ultimate crucible is an encounter with an entity who can see through his grease-stained sovereign fortress and expose the terrified, broken, genetically corrupted void hiding behind the wrench.',
    alert:
      'ENCOUNTER AT THE RAILWAY SUBSTATION:\nThe Pilot visits Adince Louvin (054) at The Crucible, spine radiating agony, bringing a custom hand-machined titanium rotor linkage forged with steady hands to demand appraisal of its mechanical geometry. He wants validation that his hands can create flawless physics.\nAdince puts on wire-rimmed glasses, uses Swedenborgian Correspondences to look past the titanium into his eyes, and rests her bare palm directly against the branching lightning scar on his forearm.',
    quote:
      'There is no sovereign mechanic here. There is no mastery over the iron. This titanium linkage... it isn\'t an instrument of freedom. It is the spiritual correspondence of an absolute, paralyzing, suffocating terror. You build these machines, you risk your life in the sky, and you preach about independence because you are so profoundly, unspeakably terrified of the fact that your own body is a broken machine that you cannot fix. You think the lightning made you worthless. You think you are a corrupted circuit. You worship the engine because an engine can be rebuilt, and you are terrified that you are permanently shattered. You endure the pain on the floor because you think you deserve to suffer for being broken. You aren\'t a rebel of the sky, child. You are just a desperately lonely, exhausted man, covered in grease, tightening bolts in the dark so you don\'t have to admit how much it hurts to be human.',
    details: [
      {
        label: 'THE TOTAL STRUCTURAL COLLAPSE',
        content:
          'The Guarded Spine and stoic endurance dissolve instantly. The heavy spine involuntarily caves inward, physical pain overwhelming stoicism. Arms drop limply. At that exact moment, the tremor hits violently in his right hand with no strength left to hide it. Eyes pool with genuine biological tears, registering absolute grief. An involuntary, broken shuddering sob escapes as his mechanical armor is stripped away. Stumbles backward, frantically covering his lightning scars in shame, fleeing into the mud--realizing no amount of torque can tighten a broken soul.',
      },
    ],
    incidentFile: 'THE CRUCIBLE INCIDENT // DIAGNOSTIC EXPOSURE',
  },
];
