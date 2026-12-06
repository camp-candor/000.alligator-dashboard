import type {
  CharacterSummary,
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
  TheoreticalConcept,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '030',
  code: 'DOSSIER 0030',
  role: 'POST-HUMANIST BIO-GENETICIST',
  department: 'WIREGRASS AQUACULTURE & REGENERATIVE MEAT SYSTEM (WARMS)',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 030',
  status: 'STATUS: REPTILIAN UTILITY // CALORIC EXTRACTION',
  name: 'AVOCADO SLYSDALE',
  title: '030: AVOCADO SLYSDALE',
  subtitle:
    'THE COLD-BLOODED FUTURIST / REGENERATIVE MEAT-FARMER | PHILOSOPHY: JOHN GRAY (PESSIMISTIC REALISM / STRAW DOGS)',
  systemId: 'BIO-CRISPR-030-SLYSDALE',
  subJurisdiction: 'WIREGRASS BASIN // SECTOR 08 (CONCRETE ABATTOIR)',
  threatToBiology: 'CALORIC AMORTIZATION & REPTILIAN AMPUTATION',
  threatToBiologyDetails: {
    summary:
      'Humanity processed as Homo rapiens--a rapacious, destructive biological plague biologically incapable of moral progress, kept alive exclusively through infinite, systemic, non-consensual regenerative animal harvest.',
    dimensions: [
      {
        vector: 'PHILOSOPHICAL: ERADICATION OF MORAL PROGRESS (STRAW DOGS)',
        altheusserianConcept: 'Homo Rapiens & Secular Delusions (John Gray, 2002)',
        content:
          'In John Gray\'s devastating anti-humanist manifesto Straw Dogs, human progress is dismantled as a pathetic, secular religion. Humans accumulate scientific knowledge and build deadlier tools, but remain biologically incapable of moral or political evolution. We are Homo rapiens: rapacious primates driven purely by primal appetite, biologically destined to overpopulate, strip the earth, and starve. Slysdale views human rights, ethics, and dignity as neurological coping mechanisms invented by frightened apes who cannot bear the dark.',
      },
      {
        vector: 'BIOLOGICAL & INDUSTRIAL: SYSTEMIC HORROR AS THERMODYNAMICS',
        altheusserianConcept: 'The Ouroboros Crocodilian & Caloric Tax',
        content:
          'Under swinging surgical lamps in a concrete swamp bunker, Slysdale performs illegal high-level CRISPR gene-splicing, splicing axolotl and salamander regenerative biology into aggressive swamp alligators. Every few weeks, hydraulic clamps pin the 600-lb beasts, a hydraulic guillotine violently severs their meat-dense tails in oceanic blood volume, and the screaming reptiles are thrown into nutrient-slurry pits to regrow their flesh. Pain is not a moral sin to Slysdale; it is pure physics--a mechanical transfer of calories to forestall terminal human famine.',
      },
      {
        vector: 'PSYCHOLOGICAL: THE IMPENETRABLE ARMOR OF REPTILIAN APATHY',
        altheusserianConcept: 'The Saurian Stare & Pathological Heartbreak',
        content:
          'Slysdale smells permanently of metallic blood, industrial bleach, chlorhexidine, and raw reptilian musk. He wears mud-caked surgical scrubs inside heavy rubber chest waders, hiding behind a flip-down welder\'s mask. His unblinking saurian stare and 60 BPM flatline are not innate sadism, but a calcified psychological scar: an impenetrable defense mechanism constructed to mask a profound, agonizing inability to accept the death of the world. He acts the cold-blooded reptile because feeling the grief of the dying earth would instantly explode his heart.',
      },
    ],
  },
  operativeFunction:
    'CRISPR-Modified Ouroboros Crocodilian Regeneration & Industrial Tail Harvesting',
  apparatusAlignment:
    'Post-Humanist Pessimism / Anti-Enlightenment Realism (John Gray)',
  pathologicalDefense:
    'Reptilian Economy & Surgical Detachment Masking Catastrophic Heartbreak',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING PULSE',
    value: '<= 60 BPM',
    subtext: 'Zero elevation under crisis',
    status: 'nominal',
  },
  {
    label: 'BLINK RATE',
    value: '0.02 / MIN',
    subtext: 'Saurian Stare (Unblinking)',
    status: 'active',
  },
  {
    label: 'STARTLE REFLEX',
    value: '0.000 (ERADICATED)',
    subtext: 'Explosive kinetic evasion only',
    status: 'eradicated',
  },
  {
    label: 'VOCAL INFLECTION',
    value: 'THE FLATLINE (0 Hz)',
    subtext: 'Low, gravelly, absolute monotone',
    status: 'nominal',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'CRISPR_SPLICING',
    state: 'ACTIVE',
    protocol: 'Axolotl & Salamander Hybridization',
    active: true,
  },
  {
    token: 'EMPATHY_INDEX',
    state: '0.000',
    protocol: 'Null Empathic Coefficient (Calcified)',
    active: false,
  },
  {
    token: 'SAURIAN_STARE',
    state: 'UNBLINKING',
    protocol: 'Zero Mammalian Warmth',
    active: true,
  },
  {
    token: 'KINETIC_BURST',
    state: 'EXPLOSIVE',
    protocol: 'Reptilian Reflex Mechanics',
    active: true,
  },
  {
    token: 'CALORIC_DEFICIT',
    state: 'ABSOLUTE',
    protocol: 'Immune to Rhetoric & Religion',
    active: false,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'CHARITY VAUGHN',
    recordId: '003',
    role: 'INDUSTRIAL SABOTEUR / ASCETIC',
    quote:
      'His genetic modification is the ultimate, demonic triumph of La Technique over nature. Slysdale has turned living reptiles into an industrial meat machine. His farm is an abomination that must be burned to the ground to save whatever remains of the human soul.',
  },
  {
    name: 'SNAKE CROTCH',
    recordId: '042',
    role: 'SOVEREIGN OF THE SWAMP',
    quote:
      'The alligator is the supreme, untamed biological killer of this basin. What Slysdale does--clamping them down, slicing their tails, forcing them to regenerate in a septic pit--is a profane insult to the wild. I shoot the regenerating beasts to give them the dignity of death.',
  },
  {
    name: 'ZAP APPLEBROOKE',
    recordId: '004',
    role: 'PR ARCHITECT',
    quote:
      'It\'s a multi-billion-dollar green protein miracle if he\'d just let me sanitize the packaging. The consumer doesn\'t need to know about the guillotine or the nutrient pits. We call it "Cruelty-Free Biosphere Amortization" and take it to Wall Street.',
  },
  {
    name: 'ADINCE LOUVIN',
    recordId: '054',
    role: 'MYSTIC STRUCTURAL ENGINEER',
    quote:
      'There is no reptile here, Avocado. You didn\'t build this slaughterhouse because you despise us. You built it because you love this broken, stupid world so desperately that watching it starve was destroying your mind. You are just a weeping doctor standing in an ocean of blood.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE BIOLOGICAL & COLD-BLOODED REALITY',
    objective:
      'The first phase demands a rigorous, unsentimental cataloging of the character\'s physical, logistical, and biological reality. The actor must entirely discard modern, liberal assumptions about "animal rights," "human dignity," and "hope." To Slysdale, these concepts are simply neurological coping mechanisms invented by primates who are afraid of the dark.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Slysdale operates a massive, concrete-lined, subterranean and surface-level aquaculture compound. Smells permanently of surgical iodine, industrial bleach, rotting meat, and raw reptilian musk.\n* Utilizes state-of-the-art CRISPR genetic editing tools resting on rusted, blood-stained metal folding tables in the middle of a swamp.\n* Harvesting process is a brutal, industrial horror: massive mechanical clamps pin Ouroboros Crocodilians, hydraulic guillotine severs tails, blood volume is oceanic.\n* Lives a life of absolute biological utility: eats the same nutrient-dense paste and regenerative meat he ships out; no pleasure in food, art, or entertainment.\n* Incredibly wealthy, but wealth is meaningless beyond purchasing filtration systems, liquid nitrogen, and biological stabilizers.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Believes humanity is a terminal plague. Biosphere collapse is a mathematical inevitability already underway.\n* Political ideologies (Marxism, Fascism, Capitalism) are bedtime stories apes tell each other while the ship sinks.\n* Reason and logic are illusions used to justify animal instincts.\n* Deeply respects alligators: vastly superior to humans because the alligator does not lie to itself; it bites, eats, breeds, and never pretends to be noble.\n* Operates without hope: building regenerative meat supply simply to buy the ape species a few more miserable decades before the final curtain drops.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HIM',
        content:
          '* Charity Vaughn (003): Saboteur views genetic modification as the ultimate, demonic triumph of La Technique over nature; an abomination that must be destroyed to save the human soul.\n* Snake Crotch (042): Apex sovereign respects alligator as supreme untamed killer; views farm as a profane insult, launching nocturnal raids to euthanize regenerating beasts to protect feral honor.\n* Zap Applebrooke (004): PR Architect sees multi-billion-dollar corporate opportunity, desperate to patent meat and market as "Cruelty-Free Green Protein," blind to visceral horror.',
      },
      {
        label: 'THE GAP (THE ENGINE OF THE CHARACTER)',
        content:
          'Slysdale believes he has achieved perfect, cold, post-human enlightenment--a man who has entirely accepted the meaninglessness of the universe. The reality--the tragic, deeply buried gap the actor must navigate--is that if Slysdale truly didn\'t care, he would just let humanity starve. His brutal 18-hour days spent standing in blood to feed a species he claims to despise is the paradoxical proof that he cannot let go. His "pessimistic realism" is a psychological defense mechanism masking an agonizing, pathetic inability to accept defeat. He plays the reptile because if he allowed himself to feel the grief of the dying earth for one second, his heart would instantly explode.',
      },
    ],
  },
  {
    number: '02',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'TACTICAL TERROR VS. THE SPECTACLE',
    objective:
      'We must translate the esoteric, macro-scale philosophy of John Gray\'s anti-humanism into a specific, high-stakes, actionable beat. Abstract philosophy cannot be acted; it must be grounded in tactical, interpersonal domination and immediate physical urgency.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'Mid-day in sweltering slaughter-room. Zap Applebrooke (004) arrives in a tailored suit pitching a global marketing campaign to sanitize the farm as "ethical, pain-free, sustainable miracle." Slysdale\'s objective is to completely, irreversibly traumatize the PR Architect: physically drag Zap to the hydraulic guillotine, force him to watch the blade sever a thrashing alligator\'s tail, and force Zap to plunge his bare, manicured hands into hot, spraying blood to shatter the illusion of the "pseudo-environment."',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'Zap Applebrooke\'s absolute, desperate psychological reliance on the "Spectacle." Zap\'s career and sanity depend on reality being packaged and sanitized. Zap resists looking at blood, closing his eyes and frantically spouting marketing jargon ("synergy," "eco-conscious," "market disruption") to protect his brain from visceral horror.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* Zap Applebrooke: Slysdale needs absolute, shivering psychological surrender to the mud; relates to Zap as a delusional, weak primate who forgot what blood smells like.\n* Hydraulic Guillotine: Relates to heavy rusted machinery as the only honest object in the room; blade does not lie, ultimate instrument of truth.\n* Thrashing Alligator: Profound, silent respect; animal paying biological tax so apes can continue to hallucinate.',
      },
    ],
  },
  {
    number: '03',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'CALCIFIED EMPATHY & THE CRUCIBLE',
    objective:
      'The actor must engage sensory and kinesthetic imagination to locate the terrifying, exhausted, cold-blooded reality of a man who views all human endeavor as a terminal disease. Eradicate all instincts for "passion" or "heroism."',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely believed human civilization was a thin layer of mold on a rock--a petri dish rapidly running out of agar--how would I interact with a politician or CEO? Not intimidated, but feeling profound, crushing boredom, viewing tailored suits as the meaningless twitching of insects.\nIf I spent 18 hours a day standing ankle-deep in blood to feed a species I despise, my empathy would burn out and calcify. Bone-deep, heavy-lidded lethargy. The world is a loud, stupid, burning room with locked fire exits.\nIf moral progress were a lie, inflicting pain isn\'t sin; it\'s physics, a transfer of calories. Pulling the guillotine lever has the emotional resonance of turning a steering wheel.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE: MEAT & MIRROR)',
        content:
          'The "Meat and the Mirror": In a rehearsal room, the actor is given a massive pile of raw animal bones, gristle, and meat. Task: spend an hour meticulously, efficiently, silently separating usable meat with a sharp knife.\nAgitator: Audio played at deafening volume--political speeches, religious sermons, weeping children, orchestral music celebrating human achievement.\nPsychological Condition: Train nervous system to completely ignore the audio as irritating background static. Stand over blood, feeling nothing but a cold reptilian desire to finish the job and go to sleep.',
      },
    ],
  },
  {
    number: '04',
    title: 'PHYSICAL GROUNDING',
    tag: 'THE APOCALYPTIC PLUMBER',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task grounding him in the demanding, brutal craft of the regenerative meat-farm, providing stark contrast to philosophical dialogue.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Standing in mud of primary holding pen operating hydraulic harvesting rig on a 600-lb Ouroboros Crocodilian.\n* Task: Manually guide thrashing tail into steel clamping bracket, lock heavy iron gears, step back, pull mechanical lever dropping hydraulic guillotine. Immediately grab pressurized canister of chemical-cauterizing foam and spray arterial geyser to seal wound and trigger regenerative CRISPR cells.\n* Physical Constraints: Slick floor of water and old blood. 600-lb beast exerting kinetic force capable of shattering ribs. Deafening noise.\n* Execution: Perform horrific violence with dead-eyed routine. Use leverage, not anger. Do not flinch at blood spray. Apply foam with the bored precision of a mechanic applying WD-40 to a rusted hinge. Apocalyptic biological horror radiated with the energy of an exhausted plumber fixing a sink.',
      },
    ],
  },
  {
    number: '05',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'THE DISSONANCE OF SURVIVAL',
    objective:
      'Test Slysdale\'s Gray-inspired anti-humanism against unpredictable, highly stressful stimuli across multiple partner encounters to ensure behavior is genuine, rather than a forced intellectual posture.',
    instances: [
      {
        id: 'INSTANCE_1',
        title: 'Instance 1: The Utopian Heresy (vs. Orbie Mayhaw)',
        description:
          'Orbie Mayhaw (Marxist machinist) breaches compound with a weapon, demanding regenerative tech for the workers\' syndicate.\n* Discovered Behavior: Terrifying, heavy-lidded exhaustion and crushing boredom. Sags against blood-stained wall wiping iodine with a rag. Monotonous, flat cadence: "You kill the bosses, Orbie. You take the farm. And then what? Your liberated workers will breed. They will get hungry... Class warfare is a distraction from biology. Shoot me or don\'t shoot me, but stop pretending you\'re building a new world. You\'re just changing the seating arrangement on the Titanic." Discovers he pities revolutionaries, viewing hope as a biological defect.',
      },
      {
        id: 'INSTANCE_2',
        title: 'Instance 2: The Sovereign\'s Mercy (vs. Snake Crotch / 042)',
        description:
          'Snake Crotch launches nocturnal raid euthanizing regenerating beasts with high-caliber rifle to end amputation cycle out of feral mercy.\n* Discovered Behavior: Absolute, clinical stillness from catwalk. Watches millions in biological assets die with dark philosophical amusement: "You think you\'re protecting their honor, Snake? Honor is a human delusion. They don\'t care about dignity. They only care about survival, and I made them immortal. You\'re not saving them. You\'re just projecting your own primate neuroses onto a reptile. Kill them if it makes you feel better, but don\'t call it mercy."',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          '"Look at them out there. Scurrying. Fighting over mud. They build their little political parties, they print their little manifestos, and they pray to their gods, desperate to believe that there is a narrative. There is no narrative. There is only a digestive tract. We are an evolutionary error, a species that grew a cerebral cortex too large for its own good, allowing us to invent the concept of \'tomorrow.\' There is no tomorrow. There are only calories. I will cut the tails. I will pack the meat. I will feed the apes. And I will do it without a shred of love, because love is just a chemical bribe nature uses to make us reproduce. The reptiles are the only honest things left on this planet. They look at me, and they just want to bite. God, I respect that."',
      },
      {
        label: 'THE DIVERGENCE LIST',
        content:
          '* Slysdale believes he is an enlightened realist who accepted doom; TRUTH: working himself to the bone proves he is pathologically unable to let humanity die.\n* Slysdale believes he feels only contempt for humanity; TRUTH: contempt is a scab covering unspeakable, heartbroken grief over the destruction of the natural world.\n* Slysdale believes his alligators are pure survival machines; TRUTH: projects his own desire for simplicity and silence to avoid facing his own complex human soul.',
      },
    ],
  },
  {
    number: '06',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE REPTILIAN ECONOMY & SAURIAN STARE',
    objective:
      'Isolate the biomechanical architecture of a body that has completely rejected the kinetic, emotional energy of the human race.',
    details: [
      {
        label: 'THE PHYSICAL BASELINE',
        content:
          '* Posture (The Dead-Eyed Slog): Center of gravity low, heavy, purely functional. Slumps slightly. Motionless when standing still; conserves every calorie.\n* Gait (The Amphibious Drag): Thick rubber waders, dragging feet slightly through mud and blood. Heavy, unstoppable momentum. Sluggishness is deceptive: when action is required, blindingly fast explosive twitch of kinetic violence, instantly returning to stillness.\n* Ocular Reality (The Saurian Stare): Eyes observe, never connect or intimidate. Blink rate dropped drastically; heavy, half-closed eyelids. Blank, unreadable stare of a reptile watching a bird. Zero mammalian warmth.\n* Vocal Impediment (The Flatline): Low, gravelly, absolute monotone. Waits for machines to stop rather than shouting.',
      },
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'High-stakes scene with screaming partner throwing objects. Impediment: refuse to expend a single calorie. Slowly clean dirt from under fingernail with pocketknife while delivering devastating philosophical truths without looking up.',
      },
      {
        label: 'PORTABILITY CHECK (VS. MISERO 044)',
        content:
          'Would this work for Misero (044), the Sadeian Swamp Ghoul? No. Misero is driven by Jouissance--deep, pulsing, sexualized, ecstatic pleasure. Misero enjoys the hunt. Slysdale enjoys nothing. Slysdale\'s movements are thermodynamic and mechanical. Misero is a monster of passion; Slysdale is a monster of utility.',
      },
    ],
  },
  {
    number: '07',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'THE LIFEBOAT PARADOX',
    objective:
      'Direct dramatic collision with philosophical antithesis: Charity Vaughn (003), Industrial Saboteur operating on Jacques Ellul\'s La Technique.',
    quote:
      'You think you are saving their souls, Charity. You think blowing up those vats makes you a saint. But morality is a luxury calorie. If you push that button, the meat stops flowing. In three weeks, the basin runs out of food. And when the apes get hungry, they don\'t pray. They eat each other. You want to preserve your moral purity? Fine. Push the button. But know that your clean conscience is going to be paid for in human cannibalism. You aren\'t fighting a machine. You\'re just taking food out of a starving animal\'s mouth so you can feel good about yourself.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER',
        content:
          'Charity Vaughn is wiring C4 to primary incubation vats to blow up the regenerative tech. Slysdale walks in with blood on rubber waders holding a clipboard. Does not draw a weapon; catches her in the act.',
      },
      {
        label: 'THE EXECUTION AS REPETITION',
        content:
          'Observe Charity\'s moralistic sabotage with microscopic precision, treating her belief in the "human soul" as a tragic biological glitch. Deep resonant flat certainty of an undertaker explaining dimensions of a coffin.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'Substitute Charity for a hysterical starving passenger on a lifeboat trying to punch a hole in the bottom because the wood was "unethically sourced," blind to sharks in the ocean.',
      },
    ],
  },
  {
    number: '08',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'TRAUMA RESPONSE UNDER DETONATION',
    objective:
      'Verification of physical choices under catastrophic breach: Charity detonates C4, destroying incubation vats in amniotic fluid, shattered glass, and dying embryos.',
    alert:
      'CORRECTION PROTOCOL EXECUTED:\nWhen the explosion tears through the lab, Slysdale\'s trauma response must be philosophical and reptilian, not emotionally defensive. No flinching or rage. Immediate kinetic evasion behind a concrete pillar to avoid shrapnel, then instant return to heavy, slumping stillness.\nHe lets out a slow, heavy reptilian sigh, takes a push-broom squeegee from the wall, and delivers the janitor\'s mandate:\n"Alright, Charity. You saved the world. Now get a mop. We have a lot of dead meat to sweep into the slurry pit before it rots."',
    incidentFile: 'INCIDENT LOG: DETONATION BREACH // VAT DESTRUCTION',
    details: [
      {
        label: 'VERIFICATION CHECK & FAILURE POINT',
        content:
          'If actor gasps, raises hands defensively, screams in despair, or attacks Charity in rage, the architecture collapses--the pessimistic realism was a lie.',
      },
      {
        label: 'THE PHYSICAL REBUILD & INTERNAL SHIFT',
        content:
          'Blinding kinetic evasion behind concrete pillar to avoid shrapnel, then immediate return to heavy slumping stillness. Destruction of vats is not tragedy, just a mechanical failure / caloric deficit.',
      },
      {
        label: 'THE SQUEEGEE EXECUTION & RESULT',
        content:
          'Lets out a slow, heavy, reptilian sigh. Picks up push-broom squeegee from wall. Janitorial boredom breaks Charity\'s moral fervor. She is left standing in the ruins, paralyzed by a man who refuses to give her the validation of his anger.',
      },
    ],
  },
  {
    number: '09',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'THE ABATTOIR AESTHETIC',
    objective:
      'Visual declaration of total immersion in the bloody, sterile, brutal mechanics of biological survival.',
    details: [
      {
        label: 'BASE LAYER (THE BUTCHER\'S ARMOR)',
        content:
          'Heavy industrial dark-green rubber chest waders permanently stained with swamp water and blood. Faded pale-blue or green medical surgical scrubs caked in mud, grease, and gore.',
      },
      {
        label: 'THE HARDWARE',
        content:
          'Heavy thick rubber apron. Heavy steel bone-shears, specialized cauterizing canisters, waterproof digital tablet in rubber shell updating caloric and genetic metrics.',
      },
      {
        label: 'THE FACE AND HANDS',
        content:
          'Hands and forearms dyed permanent sickly yellowish-brown from iodine, chlorhexidine, and old blood. Pale, drawn, exhausted face. Flip-down welder\'s mask or blood-spattered plastic face shield turning head into a blank machine.',
      },
      {
        label: 'GROOMING & OLFACTORY PROFILE',
        content:
          'Hair cut brutally short for hygiene. Heavy unkempt shadow beard. Scent: raw metallic blood, industrial bleach, sharp surgical iodine, and heavy prehistoric reptilian musk ("a hospital built inside a sewer").',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'STRUCTURAL COLLAPSE // THE WEEPING SAVIOR',
    objective:
      'The ultimate crucible: an encounter with an entity who sees through the anti-humanist architecture to expose the terrified, heartbroken idealist hiding behind the welder\'s mask.',
    quote:
      'There is no cold-blooded realist here, Avocado. There is no reptile. This bone, this farm, this blood... it isn\'t the work of a man who hates humanity. It is the spiritual correspondence of absolute, agonizing, crushing heartbreak. You didn\'t build this slaughterhouse because you despise us. You built it because you love this broken, stupid world so desperately, so overwhelmingly, that watching it starve was destroying your mind. You hide behind your pessimism, you pretend to be a monster, because it is easier to tell yourself that humanity is a plague than to admit how terrified you are of losing us. You aren\'t a post-human god, child. You are just a weeping, desperate doctor, standing in an ocean of blood, trying to feed a family that doesn\'t even know how to say thank you.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE (VS. ADINCE LOUVIN / 054)',
        content:
          'Slysdale travels to The Crucible railway substation to repair failing hydraulic guillotine clamp. Brings severed crocodilian bone and scale to Adince Louvin (054), mystic structural engineer reading spiritual correspondence (Swedenborgian Doctrine of Correspondences). Expects horror and lecture on playing God.\nAdince looks past the rubber waders, iodine hands, and John Gray theory, straight into his eyes. Rests palm gently against his filthy rubber-clad chest over his heart.',
      },
      {
        label: 'TOTAL CATASTROPHIC COLLAPSE',
        content:
          'Slumping spine snaps rigidly upright in agonizing panic. Saurian Stare shatters: pupils dilate, eyes fill with burning biological tears. Impeccably steady, iodine-stained hands tremble violently covering his mouth. Breathless gasp turns into broken, shuddering, wet sob.\nDrops to knees on concrete in rubber waders, weeping uncontrollably, burying face in stained hands. Flees not as a triumphant futurist, but as a shattered, exhausted savior who cannot amputate his own heart.',
      },
    ],
  },
];
