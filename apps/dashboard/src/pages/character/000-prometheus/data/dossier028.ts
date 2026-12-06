import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '028',
  code: 'DOSSIER 0028',
  role: 'THE VOLATILE CHEMIST / DICTATOR OF THE LAB',
  department:
    'THROTTLE-LOCK FERTILIZER PLANT // CLANDESTINE MEGA-LAB // ANHYDROUS AMMONIA VATS & BURN PITS',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 028',
  status:
    'STATUS: ACTIVE CLANDESTINE AUTOCRACY // THE DICTATORSHIP OF THE SABRE // ACCELERATIONIST THEOLOGY',
  name: 'MAXIMOFF GYGOR',
  title: '028: MAXIMOFF GYGOR',
  subtitle:
    'THE VOLATILE CHEMIST / DICTATOR OF THE LAB | PHILOSOPHY: JUAN DONOSO CORTES (REACTIONARY AUTHORITARIAN THEOLOGY & ORIGINAL SIN)',
  systemId: 'CORTES-028-GYGOR-VOLATILE-CHEMIST',
  subJurisdiction:
    'WIREGRASS BASIN // ABANDONED THROTTLE-LOCK FERTILIZER COMPOUND // CHEMICAL PERIMETER',
  threatToBiology:
    'REACTIONARY AUTHORITARIAN THEOLOGY, ANHYDROUS AMMONIA DESTRUCTION & APOCALYPTIC MARKET SATURATION',
  threatToBiologyDetails: {
    summary:
      'Weaponizing the reactionary authoritarian theology of Juan Donoso Cortes within an industrial clandestine mega-lab. Systematically viewing human nature as irreparably corrupted by Original Sin, producing hyper-potent amphetamines sold at deliberate massive losses to crush civic infrastructure, accelerating the collapse of the weak managerial state, and executing subordinates on sight for attempting dialogue to enforce the absolute Dictatorship of the Sabre.',
    dimensions: [
      {
        vector: 'ORIGINAL SIN & TOTAL CHEMICAL DEPRAVITY',
        altheusserianConcept: 'The Chemical Truth Serum of Fallen Nature',
        content:
          'Rejecting Enlightenment humanism and rationality, Gygor views the desperate hunger of addicts not as an illness to be cured, but as empirical proof of man\'s fallen, animalistic core under Original Sin. The hyper-potent amphetamine simply melts away the polite illusion of liberal civilization, revealing raw, depraved biology that only authoritarian terror can govern.',
      },
      {
        vector: 'THE DICTATORSHIP OF THE SABRE & ERADICATION OF DIALOGUE',
        altheusserianConcept: 'Lethal Termination of the Discussing Classes',
        content:
          'Despising liberal debaters, journalists, PR managers, and spreadsheets as existential infections that cause civilizations to collapse into blood and fire, Gygor governs his fortified laboratory with summary capital punishment. Any subordinate attempting discussion or compromise is shot in the chest and thrown into the caustic chemical burn pits.',
      },
      {
        vector: 'ACCELERATIONIST OVER-SATURATION & STATE COLLAPSE',
        altheusserianConcept: 'Provoking the Abyss to Force the Sovereign Sword',
        content:
          'Deliberately undercutting regional competitors and selling at an immense financial loss, Gygor floods the Wiregrass basin to crush hospital, law enforcement, and municipal infrastructures. He actively accelerates the collapse of the weak managerial state so that a true, terrifying authoritarian dictatorship can rise from the ashes.',
      },
    ],
  },
  operativeFunction:
    'Autonomous Clandestine Chemistry Mega-Lab, Industrial Amphetamine Hyper-Production, Weaponized Market Over-Saturation, Summary Execution of Discussion, Acceleration of Managerial State Collapse',
  apparatusAlignment:
    'Juan Donoso Cortes (1809-1853) // Reactionary Authoritarian Theology & Original Sin // The Dictatorship of the Sabre',
  pathologicalDefense:
    'The Inquisitor\'s Rod, The Sulfuric Stride, The Dogmatic Bark Masking Paralyzing Terror of Divine Forgiveness & Grace',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'VOCAL CADENCE TEMPO',
    value: '0.000 (DOGMATIC BARK)',
    subtext:
      'Concussive, loud barking tone devoid of questioning inflection, slang, or rising cadence; archaic formal cadence',
    status: 'nominal',
  },
  {
    label: 'OCULAR BLINK RATE',
    value: '< 1 BLINK/MIN (CONDEMNING STARE)',
    subtext:
      'Crushing, unblinking clarity passing cold theological judgment; treating subordinates and adversaries as vermin',
    status: 'alert',
  },
  {
    label: 'KINETIC POSTURE AXIS',
    value: '180 deg (INQUISITOR\'S ROD)',
    subtext:
      'Unrelenting rigid vertical tension locked at base of spine; hands clasped rigidly behind back like a granite icon',
    status: 'active',
  },
  {
    label: 'COMPROMISE & DIALOGUE COEFFICIENT',
    value: '0.000 (ERADICATED)',
    subtext:
      'Treating negotiation as soul infection; summary physical termination of any attempt at discussion',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'DICTATORSHIP_OF_THE_SABRE',
    state: 'SOVEREIGN',
    protocol:
      'Executing absolute, unyielding authoritarian force through the heavy-caliber revolver to hold back the abyss when fallen society collapses.',
    active: true,
  },
  {
    token: 'INQUISITORS_ROD',
    state: 'ACTIVE',
    protocol:
      'Unrelenting, rigid vertical tension anchored in base of spine, rejecting slumping labor fatigue in favor of granite-like iconographic posture.',
    active: true,
  },
  {
    token: 'CONDEMNING_STARE',
    state: 'UNBLINKING',
    protocol:
      'Zero-blink ocular diagnostic passing instant theological judgment, regarding dialogue as an infectious disease of the soul.',
    active: true,
  },
  {
    token: 'DOGMATIC_BARK',
    state: 'DEAFENING',
    protocol:
      'Concussive vocal cadence with zero rising inflection, ending every decree with absolute finality and archaic theological authority.',
    active: true,
  },
  {
    token: 'SULFURIC_STRIDE',
    state: 'ACTIVE',
    protocol:
      'Measured, heavy, deliberate military stride across grated catwalks with inevitable momentum of an executioner walking to the block.',
    active: true,
  },
  {
    token: 'CLANDESTINE_MEGALAB_SOVEREIGNTY',
    state: 'WEAPONIZED',
    protocol:
      'Operating an independent fortified dictatorship within the rusted Throttle-Lock plant, rigged with tripwires and caustic chemical burn pits.',
    active: true,
  },
  {
    token: 'MARKET_OVERSATURATION_PURGE',
    state: 'ACTIVE',
    protocol:
      'Flooding the county with hyper-potent chemical at massive loss to overwhelm weak managerial infrastructure and accelerate collapse.',
    active: true,
  },
  {
    token: 'ORIGINAL_SIN_VALIDATION',
    state: 'WEAPONIZED',
    protocol:
      'Treating addict craving not as illness, but as undeniable chemical proof of man\'s innate, fallen, depraved biology.',
    active: true,
  },
  {
    token: 'DISCUSSING_CLASSES_EXECUTION',
    state: 'ACTIVE',
    protocol:
      'Immediate lethal termination of any lieutenant or adversary who attempts debate, spreadsheet compromises, or liberal dialogue.',
    active: true,
  },
  {
    token: 'EXISTENTIAL_GRACE_TERROR',
    state: 'CRITICAL',
    protocol:
      'Deep psychological armor masking suffocating terror of Divine Grace, love, and redemption behind a cage of fire and terror.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'ZAP APPLEBROOKE',
    role: 'PR ARCHITECT & CORPORATE STRATEGIST',
    recordId: '004',
    quote:
      'The PR Architect attempts to control the county through gentle public relations and algorithmic manipulation. Zap views Gygor as a horrific, chaotic plague. Gygor views Zap with absolute, seething contempt, proving that PR cannot negotiate with the abyss.',
  },
  {
    name: 'HECKRAN COSTELLO',
    role: 'CORRUPT CORONER & BIOLOGICAL GATEKEEPER',
    recordId: '066',
    quote:
      'Costello views the dead addicts as biological waste being pruned from the gene pool; Gygor views them as theological evidence of man\'s total depravity. They are the twin architects of the county\'s body count, sharing a dark, terrifying synergy across the morgue and the lab.',
  },
  {
    name: 'ART HALLOW',
    role: 'TRANSCENDENTAL MYSTIC & ANTIQUARIAN',
    recordId: '012',
    quote:
      'Hallow believes the answer to a fallen world is radical, aristocratic detachment. Gygor views Hallow as a coward who is too afraid to wield the sword required to actually govern fallen men in the muck.',
  },
  {
    name: 'CYLOPIAN ANGLYPH',
    role: 'REACTIONARY EDITOR & PRINT OPERATOR',
    recordId: '017',
    quote:
      'Anglyph believes he can save the working class with the printed truth. Gygor hooks Anglyph\'s paper-runners on meth, proving to the editor that the working class does not want the truth; they want the pipe.',
  },
  {
    name: 'R.C. SPURL',
    role: 'ROGUE STATE TROOPER // THE HIGHWAY RONIN',
    recordId: '005',
    quote:
      'Spurl kicks in the reinforced door with Carlyle\'s heroic moral law, only to find beasts stripped of Enlightenment illusions by Gygor\'s chemical, daring the trooper to pull the trigger and prove that he too is just a violent, fallen animal.',
  },
  {
    name: 'ADINCE LOUVIN',
    role: 'MYSTIC STRUCTURAL ENGINEER // THE CRUCIBLE',
    recordId: '054',
    quote:
      'There is no divine judgment here, Maximoff. There is no holy dictator. This shattered glass, your poison, your gun... they are the spiritual correspondence of an absolute, paralyzing, suffocating terror of Grace. You aren\'t the wrath of God, child. You are just a desperately lonely, shivering man, burning the world down to hide from the light.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'Given Circumstances',
    tag: 'THE PHYSICAL, LOGISTICAL, AND THEOLOGICAL REALITY',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and theological reality. The actor must entirely discard the modern, liberal instinct to "empathize," "debate," or "rehabilitate." To Gygor, empathy is a heresy that insults the wrath of God.',
    alert:
      'OPERATIONAL REALITY // FORTIFIED CLANDESTINE COMPOUND:\nGygor operates a massive, labyrinthine laboratory inside an abandoned Throttle-Lock fertilizer processing plant. Fortified with tripwires, explosive chemical vats, and chemical burn pits. The air is a lethal miasma of anhydrous ammonia and red phosphorus shimmering in the light, rotting teeth and burning lungs.',
    details: [
      {
        label: 'Objective Facts',
        content:
          '* Gygor operates a massive, labyrinthine laboratory inside an abandoned fertilizer plant. The compound is heavily fortified, rigged with tripwires, explosive chemical vats, and fanatically terrified guards. It is an independent, fully realized dictatorship.\n* The air is a toxic, lethal miasma. The caustic fumes of anhydrous ammonia and red phosphorus constantly shimmer in the light, rotting the teeth and burning the lungs of anyone who enters.\n* He lives in monastic austerity. There are no luxury cars, no gold chains, and no mansions. His quarters are a concrete room featuring a cot, a steel crucifix, and a desk for his chemical ledgers.\n* He intentionally sells his hyper-potent product at a massive financial loss, deliberately undercutting every small-time criminal in the region to ensure total, apocalyptic market saturation.\n* He rules his subordinates with absolute, lethal sovereignty. If a runner questions an order or attempts to "discuss" a directive, Gygor executes them on the spot and throws the body into the chemical burn pits.',
      },
      {
        label: 'What The Character Believes (The Internal Reality)',
        content:
          '* Gygor believes that man is inherently, totally depraved. The intellect is an illusion designed by the Devil to make humans think they are gods.\n* He believes that the "discussing classes"--politicians, corporate managers like Zap Applebrooke, and journalists like Cylopian Anglyph--are weak, chattering fools playing parlor games on the edge of hell.\n* He believes the chemical he produces is not a poison, but a truth serum. It reveals the demonic, animalistic core of the human soul. He is an agent of divine judgment, providing the county with the exact poison it demands so it can choke on its own inherent evil.\n* He believes that because human nature is completely corrupt, only unyielding, dictatorial terror can maintain order. Sparing a life out of "mercy" is a sin against order.',
      },
      {
        label: 'What Others Say About Him',
        content:
          '* Zap Applebrooke (004): The PR Architect attempts to control the county through gentle public relations and algorithmic manipulation. Zap views Gygor as a horrific, chaotic plague. Gygor views Zap with absolute, seething contempt, proving that PR cannot negotiate with the abyss.\n* Heckran Costello (066): The Corrupt Coroner and Gygor share a dark, terrifying synergy. Costello views the dead addicts as biological waste being pruned from the gene pool; Gygor views them as theological evidence of man\'s total depravity. They are the twin architects of the county\'s body count.\n* Art Hallow (012): The transcendental mystic believes the answer to a fallen world is radical, aristocratic detachment. Gygor views Hallow as a coward who is too afraid to wield the sword required to actually govern fallen men.\n* Cylopian Anglyph (017): The Reactionary Editor believes he can save the working class with the printed truth. Gygor hooks Anglyph\'s paper-runners on meth, proving to the editor that the working class does not want the truth; they want the pipe.',
      },
      {
        label: 'The Gap (The Engine of the Character)',
        content:
          'Gygor believes he is the iron fist of God, a righteous, fearless dictator holding back the apocalypse through sheer, uncompromising terror and theological purity. The reality--the tragic, profoundly buried gap the actor must navigate--is that Gygor\'s obsession with Original Sin and total depravity is a massive, agonizing psychological shield against the terrifying concept of Grace. He preaches that all humanity is hopelessly, irredeemably evil because if he ever allowed himself to believe that human beings are capable of redemption, love, or forgiveness, he would be forced to look at the thousands of lives he has destroyed and face the horrifying reality of his own damnation. He manufactures poison and executes his men because he is absolutely terrified of the silence of a forgiving God. His dictatorship is just a heavily armed cage he built to lock himself inside.',
      },
    ],
  },
  {
    number: '02',
    title: 'Want, Obstacle, Relationship',
    tag: 'TACTICAL INTERPERSONAL DOMINATION & IMMEDIATE LETHAL VIOLENCE',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Donoso Cortes\'s Dictatorship of the Sabre into a specific, high-stakes, actionable beat. The rejection of the "discussing classes" cannot be acted abstractly; it must be grounded in tactical, interpersonal domination and immediate, lethal violence.',
    alert:
      'CRITICAL SCENE BEAT (3:00 AM IN THE LAB):\nA trusted distribution lieutenant brings a spreadsheet suggesting a more profitable, lower-purity distribution model, asking Gygor to compromise. Gygor\'s objective is to completely, violently eradicate the concept of "discussion" from his laboratory by drawing his heavy-caliber revolver and shooting the lieutenant in the chest as a cold, theological administrative action.',
    details: [
      {
        label: 'The Specific Want (The Objective)',
        content:
          'It is 3:00 AM inside the toxic, humming laboratory. One of Gygor\'s most trusted, high-level distribution lieutenants has just returned from a run. The lieutenant has noticed that they are losing money by over-saturating the market. The lieutenant makes a fatal error: he attempts to initiate a "dialogue." He brings a spreadsheet, suggesting a more efficient, profitable distribution model, asking Gygor to compromise and reduce the purity of the product to maximize margins.\nIn this exact beat, Gygor wants to execute the absolute, unyielding Dictatorship of the Sabre. His objective is to completely, violently eradicate the concept of "discussion" from his laboratory. He wants to draw his heavy-caliber revolver and shoot the lieutenant in the chest, not out of anger, but as a cold, theological administrative action, proving that the sovereign does not debate.',
      },
      {
        label: 'The Concrete Obstacle',
        content:
          'The logistical necessity of the lieutenant and the human instinct to hesitate. The lieutenant is highly capable, manages thirty men, and his death will cause a massive logistical headache for the operation. The obstacle is the rational, managerial part of the brain whispering that killing a good earner over a simple suggestion is bad for business.',
      },
      {
        label: 'Relationship Mapping',
        content:
          '* From the Lieutenant: Gygor needs absolute, silent, terrified obedience. He relates to the lieutenant not as a colleague or an employee, but as a heretic who has just attempted to introduce the poison of "liberal democracy" into a holy autocracy.\n* From the Spreadsheet: He relates to the paper with profound, acidic disgust. It is the artifact of the "discussing classes," a pathetic attempt to use math to override divine authority.\n* From the Revolver: He relates to the heavy gun as the physical manifestation of his theology. It is the Sabre. It does not argue; it resolves.',
      },
    ],
  },
  {
    number: '03',
    title: 'Personalizing the Circumstances',
    tag: 'THE INQUISITOR\'S SILENCE & SENSORY EXCLUSION OF COMPROMISE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views all human dialogue, negotiation, and compromise as literal infections of the soul. The actor must completely eradicate the instinct to "hear someone out."',
    details: [
      {
        label: 'The "Magic If"',
        content:
          '* If I genuinely, physically believed that giving a man the right to share his opinion was the exact mechanism that causes civilizations to collapse into blood and fire--how would I look at a man who says, "Can we talk about this?" I would look at him the way a surgeon looks at a burst appendix. He is actively leaking poison into the sterile cavity of my operation. The conversation must be excised immediately.\n* If I believed that every human being on earth was a violent, depraved animal hiding behind a polite mask, and that my chemical simply melted the mask off--how would I feel when I watched an addict suffering? I would feel a deep, soaring, theological vindication. The ugliness is the truth.\n* If my body was a temple of authoritarianism, breathing air filled with red phosphorus and ammonia, what would the physical sensation be? The physical sensation is one of constant, burning purification. The toxic air sears my lungs, but I welcome the pain. It keeps me awake. It burns away my mammalian softness. I am a pillar of iron standing in a lake of fire.',
      },
      {
        label: 'Pre-Story Improv Focus (The Crucible: The Inquisitor\'s Silence)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the absolute eradication of dialogue and the execution of dictatorial authority.\n\n* The Exercise: The "Inquisitor\'s Silence." The actor is placed in a rehearsal room behind a desk. Five other actors enter, presenting perfectly logical, highly beneficial, well-reasoned proposals to improve the actor\'s life or business using charm, logic, and warmth.\n* The Task: The actor playing Gygor must reject every single proposal without ever debating the merits of the idea.\n* The Psychological Condition: The actor must not yell or argue back. The moment a scene partner attempts to open a "discussion," the actor must stand up, project a terrifying, unblinking, heavy silence, and execute a swift, definitive physical action (like pointing to the door or destroying the partner\'s prop) that absolutely terminates the interaction. The actor must train their nervous system to view the partner\'s "logic" as deeply offensive. When the actor can make a room full of highly logical, persuasive people feel a profound, shivering terror of ever speaking another word, the baseline of the Reactionary Theologian is established.',
      },
    ],
  },
  {
    number: '04',
    title: 'Physical Grounding',
    tag: 'DECANTING BOILING VOLATILE CARBOYS WITH MONASTIC PRECISION',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly toxic, and highly volatile reality of a clandestine mega-lab, providing a stark physical contrast to the elevated, theological nature of his philosophy.',
    alert:
      'INDEPENDENT ACTIVITY CONSTRAINTS // DEADLY CHEMICAL HANDLING:\nLifting and tilting a boiling, pressurized glass carboy of anhydrous ammonia and red phosphorus slurry across an industrial funnel. Toxic fumes burn eyes and throat. Slightest tremor causes catastrophic explosion. Minimal protective gear worn as bodily penance.',
    details: [
      {
        label: 'The Independent Activity',
        content:
          'Gygor is standing in the center of the vibrating, humming fertilizer plant. He is manually decanting a massive, boiling glass carboy of anhydrous ammonia and red phosphorus slurry.\n\n* The Task: He must use heavy, insulated tongs to lift the bubbling, highly pressurized, volatile glass vessel. He must carefully tilt it, pouring the searing, toxic chemical across a massive, coffee-filter-lined industrial funnel to separate the crystallized product from the toxic slag.\n* The Physical Constraints: The fumes are incredibly dense, burning the eyes and the back of the throat. If he pours too quickly, the reactive chemicals will instantly explode, incinerating him and the entire building. He is wearing minimal protective gear--refusing a full hazmat suit because he views the physical suffering of the fumes as a necessary penance for the flesh.\n* The Execution: The actor must perform this horrific, high-stakes, lethal physical task with the effortless, terrifying, unhurried precision of a monk performing a high mass. He does not flinch from the burning vapor. His hands are rock-steady. He pours the boiling liquid with perfect, continuous, unbroken flow. This activity drills the core physical paradox of the character: executing acts of massive, highly volatile, filthy chemical engineering using the absolute, rigid, uncompromising stillness of a religious zealot.',
      },
    ],
  },
  {
    number: '05',
    title: 'Discovering Psychology (Never Assigning It)',
    tag: 'THEOLOGICAL AUTHORITARIANISM TESTED AGAINST VARIED STIMULI',
    objective:
      'We must test Gygor\'s Donoso Cortes-inspired philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "drug lord." We must force the actor into situations where his authoritarian theology clashes violently with the shifting moral and corporate landscapes of the basin.',
    instances: [
      {
        id: 'INST-01',
        title: 'Instance 1: The Eradication of the Discussing Classes (Zap Applebrooke - 004)',
        description:
          'Zap Applebrooke, the PR Architect, attempts to negotiate a monthly corporate retainer to halt sales in a critical Throttle-Lock logging camp zip code. Discovered Behavior: Terrifying, cold, absolute ideological disgust. Gygor ignores the briefcase of cash, adopts the rigid posture of an inquisitor, and barks: "You think you can purchase a boundary line, Applebrooke. You think you can negotiate with the rot in your own workers\' souls. You are a clerk playing with spreadsheets while the house burns down. Keep your money. I am going to triple the supply to your camp by Friday. I am going to strip the skin off your workforce until you are forced to pick up a rifle and rule them with terror, or watch your empire burn. The time for discussion is over." He discovers the ecstatic, righteous joy of completely shattering the illusion of the corporate manager.',
      },
      {
        id: 'INST-02',
        title: 'Instance 2: The Mockery of the Ascetic (Art Hallow - 012)',
        description:
          'Art Hallow, the transcendental mystic, arrives at the lab perimeter demanding Gygor shut down the lab and seek spiritual purity in the silence of the woods. Discovered Behavior: Absolute, cosmic, visceral contempt. Gygor laughs a harsh, barking, joyless sound: "You sit in your museum, Hallow, meditating on the spirit while the world drowns in sin. You are a coward. You are too afraid to wield the sword required to actually govern fallen men. I do not hide from the filth; I bathe them in it. I am the architect of the punishment they deserve. Go back to your silence. I have a world to execute." He discovers that he views spiritual retreat as the ultimate abdication of the sovereign\'s duty to punish.',
      },
      {
        id: 'INST-03',
        title: 'Instance 3: The Destruction of the Enlightenment (Cylopian Anglyph - 017)',
        description:
          'Cylopian Anglyph, the Reactionary Editor, believes he can save the working class with the printed truth. Gygor captures one of Anglyph\'s dedicated paper-runners, forcibly hooks him on hyper-potent amphetamines over three days, and drops the shivering boy back on the steps of the Intelligencer. Discovered Behavior: Profound, chilling, theological vindication. The boy does not want the newspaper; the boy is screaming for the pipe. Gygor proves to the editor that information, logic, and truth are utterly powerless against the innate, depraved biology of the human animal. Destroying an innocent mind brings him terrifyingly closer to his dark God.',
      },
    ],
    details: [
      {
        label: 'Point-of-View Work (The Internal Monologue)',
        content:
          'When Gygor stands on the metal catwalk above his laboratory at 4:00 AM, looking down at terrified workers between boiling vats: "Look at them. They do not speak. They do not question. They only obey. This is the only natural state of man. Fear is the only true gravity. The fools outside think they can vote their way out of the abyss. They think they can buy their way out. But the abyss is inside their own blood. I am just providing the key to the lock. I will flood this county until the hospitals crack, until the police drop their badges, until the sheer, screaming weight of the depravity forces them to drop to their knees and beg for a dictator. I will be the fire that purges the earth of the illusion of freedom."',
      },
      {
        label: 'The Divergence List',
        content:
          '* Gygor believes his Donoso Cortes-inspired theology makes him a holy, righteous instrument of divine judgment. The truth is, his entire operation is a massive, untreated trauma response; he is profoundly, agonizingly terrified of his own uncontrollable inner demons, using the dictatorship to build a cage for himself.\n* Gygor believes he is immune to the corruption of the drug because he doesn\'t consume it. The truth is, the power and the violence are his chemical dependency. He is just as addicted to the terror he inflicts as his customers are to the amphetamine.\n* Gygor believes he is a man of God. The truth is, if he ever encounters a force that forces him to actually witness an act of pure, unselfish, unexplainable human grace (like a true mystic), his authoritarian armor will instantly shatter, and he will be forced to admit that he manufactured the apocalypse for nothing.',
      },
    ],
  },
  {
    number: '06',
    title: 'Deriving the Physical Choice',
    tag: 'THE INQUISITOR\'S ROD, THE SULFURIC STRIDE & THE DOGMATIC BARK',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the chemical-decanting activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is the physical anchor for absolute, theological, dictatorial terror?',
    details: [
      {
        label: 'The Physical Baseline: The Inquisitor\'s Rod and the Sulfuric Stride',
        content:
          'Gygor\'s physical life is defined by extreme, unrelenting, agonizingly rigid vertical tension. He completely rejects the heavy, slumping exhaustion of the laborers or the erratic, prowling energy of the warlords. He moves like an iron spike driven into stone.\n\n* The Posture (The Inquisitor\'s Rod): The actor must center their energy directly in the base of the spine, pulling the body into a state of terrifying, unnatural straightness. He does not lean. He does not slouch. When he stands, his hands are often clasped rigidly behind his back. He occupies space with the absolute, unbending, frictionless authority of a religious icon carved from granite.\n* The Gait (The Sulfuric Stride): When he walks across the grated catwalks of his lab, he does not swagger or pace. He executes a sharp, deliberate, military-esque stride. His footfalls are heavy, intentional, and perfectly spaced. He moves with the terrifying, inevitable momentum of an executioner walking to the block. The men around him physically scramble out of his path.\n* The Ocular Reality (The Condemning Stare): Gygor does not use eye contact to connect or negotiate. He uses it to pass judgment. The actor must drastically reduce their blink rate to almost zero. When a subordinate speaks to him, he looks at them with a heavy, unreadable, crushing, unblinking clarity. His eyes are cold, dark, and utterly devoid of mercy. He looks at people the way a man looks at a cockroach before stepping on it.\n* The Vocal Impediment (The Dogmatic Bark): He completely eradicates hesitation, questioning inflection, or emotional desperation from his voice. He never ends a sentence with a rising tone; every sentence is a period. He speaks in a loud, resonant, concussive bark that echoes off the concrete walls. His phrasing is highly formal, devoid of slang, utilizing archaic, theological cadence to deliver lethal commands.',
      },
      {
        label: 'Drilling the Impediment',
        content:
          'The actor must practice delivering catastrophic, life-altering commands while physically navigating the profound constraint of absolute, dictatorial rigidity.\n\n* The Drill: The actor engages in a high-stakes scene with a partner who is weeping, begging for their life, and attempting to offer a perfectly logical, highly profitable compromise to save themselves.\n* The Impediment: The actor playing Gygor must absolutely refuse to show human empathy or bend their posture. They must maintain the Inquisitor\'s Rod. They must look at the weeping partner and completely ignore the logic of the compromise. The actor must use the Dogmatic Bark to abruptly, loudly terminate the conversation, executing a swift pantomimed action (drawing a weapon) with zero physical hesitation or emotional buildup, proving that the sovereign does not debate.',
      },
      {
        label: 'The Portability Check (Contrast vs. Theidocidy Jones - 026)',
        content:
          'Would this rigid, barking, unbending physicality work for Theidocidy Jones (026), the Gridiron Warlord who is also a man of absolute authority?\n\n* The Test: No. Jones is a warlord. Jones\'s authority is horizontal, prowling, and partisan. Jones leans forward, chewing tobacco, ready to execute physical violence on the turf. Gygor is an inquisitor. Gygor\'s authority is vertical, static, and theological. Gygor stands perfectly straight, hands behind his back, executing violence as an administrative, religious duty. Jones wants you to break the enemy\'s collarbone; Gygor wants you to burn in hell. The physical choice is earned because it is uniquely rooted in Donoso Cortes\'s theory of the absolute, divine Dictatorship of the Sabre.',
      },
    ],
  },
  {
    number: '07',
    title: 'Bringing It to Text and Partner',
    tag: 'DRAMATIC COLLISION WITH THE HIGHWAY RONIN (R.C. SPURL - 005)',
    objective:
      'We place this rigid, totalitarian, theological architecture into direct dramatic collision with its absolute philosophical and moral antithesis: the righteous, transcendent, individual heroism of the Highway Ronin.',
    quote:
      'You bring a badge into the abyss, Spurl?! You think your moral law means anything to a man who has tasted the bottom of his own soul?! Look at them! They do not fear your gun! They do not fear your God! The chemical has stripped away the lie of the Enlightenment, and this is what is left: raw, starving, depraved animals! You cannot save them! You cannot arrest a tidal wave of sin! Put the gun away, Trooper, before the beasts smell your fear and tear you to pieces!',
    details: [
      {
        label: 'The Textual Encounter',
        content:
          'It is 2:00 AM inside one of Gygor\'s horrific, ammonia-stinking distribution trap-houses on the edge of the county. R.C. Spurl (005), the Rogue State Trooper, operates on Carlyle\'s belief that a single, righteous hero can enforce divine moral order. Spurl has violently kicked in the reinforced front door, his heavy revolver drawn. Spurl expects the dealers and addicts inside to cower before the moral law, to show fear and recognition of their own guilt. Instead, Spurl finds a room full of men completely stripped of their humanity by Gygor\'s hyper-potent product--feral, fearless beasts who feel no pain and possess no conscience, staring at the Trooper\'s gun with blank, hungry eyes. Maximoff Gygor steps out from the back room, wearing his heavy chemical apron.',
      },
      {
        label: 'The Execution as Repetition',
        content:
          'The actor playing Gygor must never deliver his lines as a panicked criminal, a gloating drug lord, or an angry thug. He must process Spurl\'s reliance on "moral law" and "heroism" with microscopic, terrifying, theological precision, treating Spurl\'s belief in human redemption as a pathetic, hilarious, deeply insulting illusion. When Spurl shouts commands and demands they surrender to the law, Gygor must process his words as the whining of a deluded child playing dress-up. Every line Gygor delivers must be a heavy, crushing, Donoso Cortesian rejection of Spurl\'s reality. He speaks with the terrifying, overwhelming volume of a dark god explaining the universe to an insect.',
      },
      {
        label: 'The Specific Substitution',
        content:
          'For the actor playing Gygor, R.C. Spurl cannot be treated simply as a dangerous, armed cop.\n\n* The Substitution: The actor must substitute Spurl for a man who has walked into the middle of a roaring, Category 5 hurricane holding a tiny, broken paper umbrella, screaming at the wind to stop blowing because it is "against the rules." Gygor is the hurricane, watching the man realize his umbrella is useless.\nWhen Spurl levels the heavy revolver at his chest, Gygor does not flinch. He executes the Inquisitor\'s Rod, standing perfectly straight in the center of the trap-house, surrounded by the twitching addicts. He does not reach for a weapon. He uses the sheer, horrific reality of the room as his shield. He delivers his manifesto on Original Sin in a booming, dogmatic bark.',
      },
    ],
  },
  {
    number: '08',
    title: 'Verification and Correction',
    tag: 'SURVIVING KINETIC RETALIATION UNDER THE BARREL OF THE LAW',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie brawling when the moral reality violently breaches his authoritarian perimeter.',
    alert:
      'CRITICAL FAILURE POINT // LETHAL PHYSICAL INVASION:\nSpurl grabs the collar of Gygor\'s apron in his fist and jams the barrel of his heavy revolver directly into the center of Gygor\'s forehead, screaming he will execute the chemist. If Gygor flinches, wrestles, cries out, or scrambles backward, the entire architecture collapses. He must lock his spine and lean directly into the cold steel barrel.',
    details: [
      {
        label: 'The Verification Check',
        content:
          'During the confrontation, Spurl realizes that philosophical threats will not penetrate the dictator\'s fanaticism. Driven to absolute, rigid, Carlylean duty by the horror of the trap-house, Spurl snaps. He executes a sudden, uncompromising kinetic movement. Spurl ignores the feral addicts, lunges across the room, and violently grabs the heavy, chemical-stained collar of Gygor\'s apron in his left fist, jamming the barrel of his heavy revolver directly into the center of Gygor\'s forehead, screaming that he will execute the chemist right here in the filth to end the plague.\n\n* Did the physical choice survive? Did the actor maintain the Inquisitor\'s Rod? Did he gasp, throw a frantic punch, or scramble backward?\n* The Failure Point: If the actor playing Gygor flinches, engages in a frantic, sweaty wrestling match, cries out, or shows standard human adrenaline and terror of the gun, the entire architecture of the character has collapsed. If he fights or cowers like a normal man trying to survive an arrest, his theological superiority is a lie.',
      },
      {
        label: 'The Correction (Rebuilding the Foundation)',
        content:
          'When the physical assault occurs, Gygor\'s trauma response must be profoundly philosophical, dictatorial, and terrifyingly immovable, masking his internal physical vulnerability with the absolute armor of his dark theology.\n\n* The Physical Rebuild: When the trooper grabs his apron and jams the gun to his skull, Gygor\'s muscles must not contract into a defensive, struggling ball. He must instantly go completely, terrifyingly rigid. He offers zero physical retreat. The actor must lock their cervical spine, leaning their forehead directly into the cold steel of the gun barrel, challenging the physical force.\n* The Internal Shift: The gun is not a threat; it is the ultimate, pathetic confirmation of the liberal hero\'s failure. When the moral law fails, the "righteous" man resorts to the exact same violence as the sinner. He feels no fear; he feels absolute, soaring, theological vindication.\n* The Execution: The actor must not blink. He looks directly into the furious, righteous eyes of the Trooper. The Condemning Stare remains absolute. He lowers his voice, dropping from a bark into a lethal, concussive whisper, utilizing the feral reality of the room to crush the physical threat: "Pull the trigger, Spurl. Execute me without a trial. Break your own holy law. Prove to me that you are just a violent, fallen animal like the rest of us. But know this: the moment my brain hits the floor, these starving dogs will swarm you. They will tear your uniform to shreds, they will break your bones, and they will eat your badge, because without me here to terrify them into obedience, they have no master. You kill me, and you drown in the abyss."\n* The Result: Spurl, staring into the absolute, unblinking, psychotic certainty of a man who is actively daring the hero to murder him and trigger a bloodbath, experiences a profound, agonizing cognitive collision. The sheer, psychological ruthlessness of the Reactionary Theologian breaks the Trooper\'s momentum. Spurl realizes he cannot win a war against the feral mob by killing their only dictator. Disgusted, Spurl releases the apron and backs away, lowering the gun, physically repelled by the reality of Original Sin. The choice is verified.',
      },
    ],
  },
  {
    number: '09',
    title: 'External Details, Last',
    tag: 'THE CHEMIST\'S CASSOCK, RESPIRATOR STOLE & TOXIC CATHEDRAL AURA',
    objective:
      'Only now, after the internal reality of the Inquisitor\'s Rod, the Dogmatic Bark, and the esoteric obsession with Donoso Cortes are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to austere, toxic, authoritarian control, providing a shocking visual contrast to the chaotic filth of his own customers.',
    cards: [
      {
        title: 'The Silhouette (The Chemist\'s Cassock)',
        content:
          'Stark, monochromatic, austere clothing. Heavy, dark wool trousers and a plain, collarless shirt. When in the lab, he wears a massive, heavy-duty, dark industrial rubber apron that falls past his knees, heavily stained with chemical burns and red phosphorus stains. It functions visually as a dark priest\'s cassock.',
        subtext: 'VISUAL ARCHETYPE: INQUISITORIAL PRIEST / INDUSTRIAL MONK',
      },
      {
        title: 'The Hardware (The Dictator\'s Tools)',
        content:
          'A heavy, industrial, dual-cartridge respirator mask hangs around his neck like a perverse religious stole. He carries a heavy, blued-steel, large-caliber revolver holstered openly on his hip--the literal embodiment of the Dictatorship of the Sabre.',
        subtext: 'HARDWARE: DUAL-CARTRIDGE RESPIRATOR & BLUED-STEEL REVOLVER',
      },
      {
        title: 'The Grooming & Scars',
        content:
          'His head is shaved completely bald. His skin is pale, drawn, and heavily scarred with tiny chemical burns from flying caustic slag. His eyes are sunken from chronic sleep deprivation, but they burn with intense, terrifying clarity.',
        subtext: 'PHYSIOLOGY: SHAVED SKULL // CAUSTIC SLAG SCARRING // SUNKEN GAZE',
      },
      {
        title: 'The Olfactory Profile (Toxic Cathedral)',
        content:
          'He smells overwhelmingly of sharp, eye-watering anhydrous ammonia, the garlic-and-matchstick reek of red phosphorus, sharp gun oil, and the faint, unsettling scent of burning frankincense resin he burns in his austere quarters. He smells like a toxic cathedral.',
        subtext: 'SCENT: ANHYDROUS AMMONIA // RED PHOSPHORUS // FRANKINCENSE',
      },
    ],
  },
  {
    number: '10',
    title: 'Never Actually Finished (The Catalyst of the Void)',
    tag: 'THE CATASTROPHIC COLLAPSE OF THE INQUISITOR BEFORE FORGIVING GRACE',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Maximoff Gygor, the ultimate crucible is an encounter with an entity who can see entirely through his massive, insulated, authoritarian architecture and expose the terrified, broken, desperately hopeless man hiding behind the theology of Original Sin.',
    quote:
      'There is no divine judgment here, Maximoff. There is no holy dictator. This shattered glass, your poison, your gun... they aren\'t the weapons of an inquisitor. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of Grace. You flood this county with poison, and you execute your own men, and you preach that the entire world is irredeemably evil because you are so profoundly, unspeakably terrified that it isn\'t. You are terrified that human beings can actually be saved. Because if humanity is capable of redemption, love, and forgiveness... then what does that make you? You built a cage of fire and terror because you are too cowardly to drop the gun, fall to your knees, and bear the agonizing, beautiful weight of asking for forgiveness. You aren\'t the wrath of God, child. You are just a desperately lonely, shivering man, burning the world down to hide from the light.',
    alert:
      'THE CATASTROPHIC STRUCTURAL COLLAPSE:\nThe actor playing Gygor must allow the Inquisitor\'s Rod and the Condemning Stare to experience a total, catastrophic structural collapse. His spine involuntarily caves inward, pupils dilate in suffocating panic, hands tremble clutching his throat, and he gasps a broken, shuddering sob as his ideological cage shatters in the blinding light of emotional reality.',
    details: [
      {
        label: 'The Ongoing Crucible: Encountering Adince Louvin (054)',
        content:
          'What happens when Maximoff Gygor, the Volatile Chemist, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nGygor, driven by a rare, agonizing moment of spiritual terror after executing a young runner who begged for forgiveness, visits the railway substation of The Crucible in the dead of night. He brings Adince a heavy, shattered, acid-etched glass beaker from his lab--a vessel that exploded during a volatile cook. He drops it on her anvil. He demands that Adince appraise its structural failure. Gygor expects Adince to marvel at the deep, terrifying, physical force of the chemical reaction. He wants the mystic to confirm that the glass failed because the chemicals are inherently violent and uncontrollable, validating his belief that the world is inherently depraved and can only be managed by terror.\n\nBut Adince Louvin does not flinch from the toxic glass or the barking dictator. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the heavy rubber apron, past the heavy revolver, past the theology of Juan Donoso Cortes, straight through the shattered beaker, and into Gygor\'s eyes.\n\nThe actor playing Gygor must allow his entire, massive, totalitarian, inquisitorial fortress to be systematically, utterly obliterated in this beat. Adince does not look at the Dictator with awe or anger. She looks at him with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his scarred, chemical-burned hands entirely, and gently rests her bare, warm palm directly against the heavy rubber apron over his heart. She tells him the terrifying, clinical truth.',
      },
      {
        label: 'The Actor\'s Task in the Collapse',
        content:
          'If Gygor simply sneers, quotes scripture, and walks out, the performance is dead. The scene fails.\n\nThe actor must let the unshakeable, perfectly vertical, rigid spine slowly, involuntarily cave inward under an astronomical, existential weight. The cold, dead, condemning eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady, scarred hands tremble violently as they reach up, not to push the mystic away, but to frantically, desperately clutch at his own throat, as if the toxic air has finally asphyxiated him.\n\nFor the first time in his existence, Gygor must look at another human being and realize that his entire theology is a lie. The doctrine of total depravity is an illusion. The holy dictatorship is just a bandage over a gaping, infected wound of profound, inescapable self-hatred.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the concussive bark of a dictator, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, emotional reality. He stumbles backward, abandoning the shattered glass on her table, fleeing the substation not as a triumphant apex predator of the lab, but as a shattered, weeping ghost who has finally realized that all the terror and all the poison in the world cannot save a man from the terrifying mercy of a forgiving God.',
      },
      {
        label: 'Living, Evolving Hypothesis',
        content:
          'The character is never finished. Maximoff Gygor remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken inquisitor standing in a toxic laboratory, staring at a boiling vat of chemicals, desperately trying to maintain the fear so he never has to face the terrifying, beautiful silence of his own empty soul.',
      },
    ],
  },
];
