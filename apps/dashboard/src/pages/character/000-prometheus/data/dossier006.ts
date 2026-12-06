import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '006',
  code: 'DOSSIER 0006',
  role: 'THE URSINE GATOR-MATRON / TERRITORIAL SOVEREIGN',
  department: 'BLACKWATER OXBOWS // DECAYING SINGLE-WIDE TRAILER // REPTILIAN ENCLAVE',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 006',
  status: 'STATUS: ACTIVE TERRITORIAL SOVEREIGN // PERPETUAL STATE OF EXCEPTION // KATECHON BREEDER',
  name: 'SNAKE CROTCH',
  title: '006: SNAKE CROTCH',
  subtitle:
    'THE URSINE GATOR-MATRON / TERRITORIAL SOVEREIGN | PHILOSOPHY: CARL SCHMITT (POLITICAL THEOLOGY & THE NOMOS OF THE EARTH)',
  systemId: 'SCHMITTIAN-NOMOS-006-SNAKE-CROTCH',
  subJurisdiction: 'WIREGRASS BLACKWATER OXBOWS // DEEP SLOUGHS & UNMAPPED CYPRESS BASIN',
  threatToBiology: 'LETHAL SOVEREIGN EXCEPTION, PRIMORDIAL NOMOS DEFENSE & KATECHON BIOLOGICAL PROJECTION',
  threatToBiologyDetails: {
    summary:
      'The ruthless, cold-blooded suspension of normal legal and mammalian order; weaponizing practical agriscience to breed cold-hardy alligators as an apocalyptic Katechon, and exercising lethal sovereign power to excise corporate and bureaucratic enemies from the primordial mud.',
    dimensions: [
      {
        vector: 'THE FRIEND/ENEMY DISTINCTION & THE NOMOS OF THE EARTH',
        altheusserianConcept: 'The Sovereign Decision & Primitive Land Taking (Carl Schmitt)',
        content:
          'Snake Crotch categorically rejects the liberal democratic illusion of universal human coexistence. You are either bound to her by blood, territory, and primordial survival (Friend/Kin), or you are an invasive threat marked for physical erasure (Enemy). She recognizes only the original, primeval division of land carved by reptiles in the blackwater silt, holding that all written statutes and deeds are bloodless frauds designed to steal dirt from the strong.',
      },
      {
        vector: 'THE STATE OF EXCEPTION & THE KATECHON BREEDING PROGRAM',
        altheusserianConcept: 'Political Theology & The Restrainer of the Apocalypse',
        content:
          'Defining sovereignty as the absolute power to decide on the exception, Snake Crotch operates outside county law to engineer cold-hardy alligators. Using volcanic poultry-litter compost fermentation (reaching 140 degF) and lipid-heavy dietary supplements, she breeds beasts that survive freezing water. These alligators are her theological Katechon--the biological anchor holding back civilizational collapse to inherit the earth after corporate industrialism freezes and starves.',
      },
      {
        vector: 'THE AGONIZING MATERNAL FRACTURE & TRAUMATIC FARADAY MUD',
        altheusserianConcept: 'The Grieving Mother & The Myth of Cold-Blooded Immunity',
        content:
          'Her hyper-violent devotion to the swamp is the calcified defense mechanism of a heartbroken mother whose human children were destroyed by the civilized state. Having suffered an unbearable betrayal, she turned to prehistoric reptiles because they do not sign false treaties, do not lie, and do not abandon their young. She plays the apex predator to permanently silence her own capacity to weep.',
      },
    ],
  },
  operativeFunction:
    'Sovereign Exception Execution, Biological Nomos Defense, Cold-Hardy Alligator Agriscience (Katechon Breeding), and Total Friend/Enemy Juridical Enforcement',
  apparatusAlignment:
    'Carl Schmitt (Political Theology, The Concept of the Political, The Nomos of the Earth) // The Sovereign Decision // Katechon Restrainer vs. Modern Managerial Leviathan',
  pathologicalDefense:
    'The Ursine Matron & Reptilian Stare Masking Catastrophic Maternal Trauma, Betrayal by Civilized Institutions & Terror of Human Vulnerability',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING PULSE',
    value: '44 BPM // VOLCANIC SLOW',
    subtext: 'Deep Ursine Grounding / Total Absence of Startle Reflex or Mammalian Panic',
    status: 'nominal',
  },
  {
    label: 'MAMMALIAN COMPLIANCE',
    value: '0.000 (ERADICATED)',
    subtext: 'Complete Rejection of Debate, Bureaucracy, and Civil Court Pleas',
    status: 'eradicated',
  },
  {
    label: 'OCULAR VECTOR',
    value: 'THE REPTILIAN STARE',
    subtext: 'Near-Zero Blink Frequency / Diagnostic Ocular Tracking of Prey',
    status: 'active',
  },
  {
    label: 'VOCAL CADENCE',
    value: 'MUD GUTTURAL BASS',
    subtext: 'Low Gravelly Resonant Monotone / No Contractions or Modern Slang',
    status: 'nominal',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'FRIEND_ENEMY_SPLIT',
    state: 'ABSOLUTE',
    protocol: 'Existential Kinship vs. Eradication of State/Corporate Invaders',
    active: true,
  },
  {
    token: 'SOVEREIGN_EXCEPTION',
    state: 'ACTIVE',
    protocol: 'Lethal Suspension of Normal Legal Order to Enforce Boundary',
    active: true,
  },
  {
    token: 'KATECHON_FERMENTATION',
    state: '140 degF',
    protocol: 'Urea & Poultry Litter Nesting Mounds / Cold-Hardy Alligator Engineering',
    active: true,
  },
  {
    token: 'REPTILIAN_STARE',
    state: 'UNBLINKING',
    protocol: 'Zero-Blink Target Tracking / Eradication of Mammalian Sympathy',
    active: true,
  },
  {
    token: 'URSINE_ANCHOR',
    state: 'MONOLITHIC',
    protocol: 'Low-Centered Pelvic Gravity / Unmovable Fluid Mass in Combat',
    active: true,
  },
  {
    token: 'MEAT_GAFF_INTERCEPT',
    state: 'WEAPONIZED',
    protocol: 'Heavy Iron Hook Strikes Inside Weapon Arcs / Submersion Drag',
    active: true,
  },
  {
    token: 'MUD_GUTTURAL_BASS',
    state: 'ACTIVE',
    protocol: 'Gravelly Chest Monotone Stripped of Modern Slang & Debate',
    active: true,
  },
  {
    token: 'THERMAL_CAMO_SHROUD',
    state: 'SOVEREIGN',
    protocol: 'Untraceable Military-Grade Netting Worn as Primitive Tribal Shroud',
    active: true,
  },
  {
    token: 'HOPPEAN_BORDER_PACT',
    state: 'RESPECTED',
    protocol: 'Strict Non-Aggression Line: Timber Ridge vs. Deep Slough Mud',
    active: true,
  },
  {
    token: 'TRAUMATIC_MATERNAL_CORE',
    state: 'DEVOURING',
    protocol: 'Agonizing Grief for Lost Human Children Masked by Monster Breeding',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'R.C. SPURL',
    role: 'The Rogue State Trooper',
    recordId: '005',
    quote:
      'She doesn\'t hide behind a desk, an election, or an attorney. When you step into that blackwater, there is only her law and the mud. We don\'t like each other, but we respect the line. Her decree is cleaner than any county court in this state.',
  },
  {
    name: 'ART HALLOW',
    role: 'The Transcendental Mystic',
    recordId: '012',
    quote:
      'A crude, tribal form of true sovereignty--a magnificent, feral beast tethered entirely to the mud. She commands the physical elements of the basin, but mistakes the biological anchor of the earth for the eternal spirit.',
  },
  {
    name: 'ZAP APPLEBROOKE',
    role: 'The PR Architect',
    recordId: '004',
    quote:
      'An illiterate, un-brandable squatter with an illegal 10-gauge sitting directly on our logistics expansion corridor. You can\'t bribe her with corporate sponsorships, you can\'t reason with her, and you can\'t spin her into a marketing campaign. She terrifies me.',
  },
  {
    name: 'SIMO BEEING',
    role: 'The Feral Coder',
    recordId: '002',
    quote:
      'Her swamp is a persistent sensor-blackout glitch in the digital grid. Every time we send autonomous LiDAR drones over those oxbows to map the terrain, she blasts them out of the sky or her bull gators drag them under. To her, our digital universe doesn\'t even exist.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE SCHMITTIAN BASELINE & THE TRAUMATIC GAP',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and biological reality. The actor must entirely discard the modern, liberal instinct to "negotiate," "comply," or respect "administrative boundaries." To Snake Crotch, a piece of paper from the courthouse is just kindling.',
    details: [
      {
        label: 'Objective Facts',
        content:
          '* Snake Crotch lives deep within the impenetrable blackwater sloughs, operating out of a decaying single-wide trailer sinking slowly into the mud. She is entirely off the grid and untracked by public utilities.\n* She breeds cold-hardy alligators as her Katechon. This is executed through practical agriscience: she utilizes feed-grade urea and ammonium compounds mixed with deep piles of decomposing pine straw and poultry litter to generate volcanic, microbial fermentation heat (up to 140 degF) inside her covered nesting mounds. She supplements hatchling diets with animal fats to alter their adipose chemistry, ensuring they survive freezing water temperatures.\n* She defends her borders with heavy iron meat-gaffs, logging axes, and a sawed-off 10-gauge shotgun loaded with heavy buckshot.\n* She maintains a quiet, Hoppean non-aggression pact with Sheriff Ryan David (001). He controls the high ground and timber tracts; she controls the deep sloughs. They recognize each other as absolute, lethal sovereigns and never cross the boundary line.\n* She receives covert, untraceable logistical support (veterinary antibiotics, thermal-camo netting) from Janky Boonaky (016), who admires Snake Crotch as the ultimate vitalist.\n* She shares a silent, feral synergy with Camp Indians (010). While Camp Indians is the spiritual sovereign of the woods, Snake Crotch is the physical, biological sovereign of the water.',
      },
      {
        label: 'What The Character Believes (The Internal Reality)',
        content:
          '* She believes the Friend/Enemy distinction is the only truth in human or animal existence. Her reptiles and her swamp are her kin (Friends). The corporations, the administrative state, and the city are the Enemy. There is no middle ground.\n* She believes that modern bureaucracy (zoning laws, property deeds, environmental regulations) is a pathetic, bloodless illusion designed by cowards who are afraid to fight for their dirt.\n* She believes she is the ultimate sovereign because she is the only entity in the basin entirely comfortable executing the State of Exception--killing without hesitation, trial, or remorse to protect her Nomos.\n* She believes the civilized world is a terminal disease, and her cold-hardy alligators are the immune response that will inherit the earth after the corporate winter freezes the humans to death.',
      },
      {
        label: 'What Others Say About Her',
        content:
          '* R.C. Spurl (005): The Rogue State Trooper is the only man who can stand on the edge of her slough without fear. They respect each other because both are non-hypocritical forces of nature acting on absolute, personal decree rather than county politics.\n* Art Hallow (012): The transcendental mystic recognizes her absolute rule as a crude, tribal form of true sovereignty, but views her as a magnificent, feral beast ultimately tied to the mud, whereas he cares for the spirit.\n* Zap Applebrooke (004): The PR Architect views her as an illiterate squatter with an illegal shotgun blocking his logistics expansion. He is terrified of her because she cannot be bought, reasoned with, or spun.\n* Simo Beeing (002): The Feral Coder views her swamp as a glitch in his code. When he attempts to map her sloughs with LiDAR drones, her gators pull them under. To her, Simo\'s digital ghost-world doesn\'t even exist.',
      },
      {
        label: 'The Gap (The Engine of the Character)',
        content:
          'Snake Crotch believes she is an invincible, prehistoric force of nature, a cold-blooded sovereign who has entirely transcended the weak, sentimental frailty of the human mammalian condition. The reality--the tragic, profoundly buried gap the actor must navigate--is that Snake Crotch\'s absolute, hyper-violent devotion to the swamp and her alligators is a massive, agonizing trauma response to profound maternal heartbreak. She breeds monsters because she was unable to protect human beings. Her rejection of human society is rooted in a devastating betrayal by the "civilized" world that cost her everything she loved. She turned to the reptiles because reptiles do not lie, they do not sign false treaties, and they do not abandon their young to the state. She plays the apex predator because she is desperately, unspeakably terrified of ever being a vulnerable human mother again.',
      },
    ],
  },
  {
    number: '2',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'THE SOVEREIGN EXCEPTION BEAT',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Carl Schmitt\'s political theology into a specific, high-stakes, actionable beat. The Friend/Enemy distinction cannot be acted abstractly; it must be grounded in immediate, physical, lethal territorial defense.',
    details: [
      {
        label: 'The Specific Want (The Objective)',
        content:
          'It is 3:00 AM in the suffocating, humid darkness of the blackwater oxbow. Daughtry, the Hobbesian Leviathan who believes the wild must be conquered and caged, has sent a team of heavily armed, corporate trappers into her slough. They are attempting to capture her largest, most sacred, cold-hardy bull alligator to display in his new flagship commercial menagerie.\nIn this exact beat, Snake Crotch wants to execute the Sovereign Exception. Her objective is not to call the police, nor to fire a warning shot, nor to negotiate. She wants to silently rise from the blackwater behind the lead trapper, drive a heavy iron meat-gaff through his tactical gear, and physically drag him beneath the weed line to drown him. She wants to feed the agent of the Leviathan to the Katechon, proving that her biological Nomos is absolute.',
      },
      {
        label: 'The Concrete Obstacle',
        content:
          'The trapper\'s modern, technological armor and overwhelming firepower. The trapper is wearing night-vision goggles, carrying an automatic weapon, and communicating via a throat-mic to a tactical overwatch team. The obstacle is the overwhelming, mechanical, coordinated force of the modern state attempting to impose a grid upon the primeval chaos of the mud.',
      },
      {
        label: 'Relationship Mapping',
        content:
          '* From the Trapper (The Enemy): Snake Crotch needs his absolute, choking, biological erasure. She relates to him not as a misguided worker, but as an invasive pathogen, a cancer cell that must be violently excised from the host body.\n* From the Blackwater: She relates to the murky, foul-smelling swamp water as her mother, her armor, and her cloak. It is the sacred fluid of her kingdom.\n* From the Alligator: She relates to the massive reptile as her blood-kin, her child, and her god. She loves the beast with a ferocity she denies to all human beings.',
      },
    ],
  },
  {
    number: '3',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE MAGIC IF & THE CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a woman who views universal humanism as a suicidal lie, and who experiences lethal violence as a clean, natural administrative duty.',
    details: [
      {
        label: 'The "Magic If"',
        content:
          'If I genuinely, physically believed that the concept of "human rights" was a pathetic fiction invented by weak men to steal land from the strong--how would I look at a man holding a legal badge?\nI would look at him the way a wolf looks at a piece of paper. The badge means absolutely nothing. His life is entirely dependent on whether or not he is standing on my dirt.\nIf I truly believed that my family (the swamp and the reptiles) was the only thing holding back the end of the world, and that the city was a machine designed to eat my children--how would I react to a trespasser? I would feel absolutely zero moral hesitation in killing him. The physical sensation of this belief is a complete, total absence of adrenaline-fueled panic. I do not fight out of anger; I fight out of cold, metabolic necessity.\nIf my body was perfectly adapted to the swamp--if I had spent forty years sinking my bare feet into the silt, smelling the sulfur, and listening to the cicadas--the physical sensation of my existence would be one of immense, liquid gravity. I am not standing on the earth; I am a root system buried inside it.',
      },
      {
        label: 'Pre-Story Improv Focus (The Crucible: The Sovereign\'s Perimeter)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the Friend/Enemy distinction and the absolute, unblinking execution of the Exception.\n\n* The Exercise: The "Sovereign\'s Perimeter." The actor is placed in the center of a rehearsal room, given a heavy prop (like a thick wooden staff or a dull hook). A physical circle is taped on the floor around them. Five other actors are instructed to try to cross the line to take a valuable object placed behind the central actor. The invading actors must try to reason, bargain, plead, or use trickery to cross the line.\n* The Task: The actor playing Snake Crotch must defend the perimeter without ever raising her voice or arguing back. She must categorize every person as the "Enemy" the moment their foot touches the tape.\n* The Psychological Condition: The actor must completely suppress the mammalian instinct to debate. When an actor crosses the line, Snake Crotch must execute a sudden, overwhelming, silent physical strike (pantomimed, safe contact) to instantly remove them from the circle. She must train her nervous system to view the application of violence not as an emotional outburst, but as the calm, inevitable physics of a falling rock. When the actor can stand in the circle, ignore all human pleading, and repel invaders with terrifying, unblinking, silent efficiency, the baseline of the Territorial Sovereign is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'PHYSICAL GROUNDING',
    tag: 'FERAL AGRISCIENCE & MICROBIAL HEAT',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly pungent, and brutally scientific reality of feral agriscience, providing a stark physical contrast to the elevated, philosophical nature of her sovereignty.',
    details: [
      {
        label: 'The Independent Activity',
        content:
          'Snake Crotch is standing in the suffocating, 100-degree humidity of the deep oxbow. She is manually mixing the volatile compost for her underground alligator nesting mounds to ensure the survival of the Katechon.\n\n* The Task: She must use a heavy, rusted pitchfork to turn and blend massive, sodden piles of rotting pine straw, poultry litter, and feed-grade urea. She must reach into a bucket of congealed, rancid animal tallow, kneading it into the compost by hand. Periodically, she must thrust her bare arm elbow-deep into the rotting core of the mound to physically test the microbial heat (aiming for exactly 140 degF).\n* The Physical Constraints: The stench of the ammonia, the rotting fat, and the sulfurous mud is intense. The microbial heat of the mound is physically burning the skin of her forearm. The physical labor of turning the heavy, wet compost requires massive, full-body torque.\n* The Execution: The actor must perform this filthy biological task with the tender, meticulous, reverent care of a mother adjusting a blanket over a sleeping infant. She does not gag at the smell. She inhales it deeply, cataloging the chemical breakdown through scent. When she plunges her arm into the burning core of the mound, she does not flinch; she closes her eyes and feels a profound, almost religious connection to the violent, life-giving heat of the earth. This activity drills the core physical paradox of the character: executing acts of grotesque, foul, back-breaking labor while radiating the absolute, chilling serenity of a creator god.',
      },
    ],
  },
  {
    number: '5',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'THREE BORDERS & INTERNAL MONOLOGUE',
    objective:
      'We must test Snake Crotch\'s Schmittian philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "swamp monster." We must force the actor into situations where her biological Nomos clashes violently with the shifting moral and technological landscapes of the basin.',
    instances: [
      {
        id: '1',
        title: 'Instance 1: The Rejection of the Post-Human (Avocado Slysdale 030)',
        description:
          'Avocado Slysdale (030), the Cold-Blooded Futurist, is running his regenerative meat farm, violently amputating and regrowing the tails of genetically modified alligators to feed the apocalypse. Snake Crotch views this as a profane insult to the sovereign killer of the swamp. She launches a nocturnal raid, breaking into his concrete pens, and begins euthanizing the mutilated, immortal beasts with a heavy rifle out of a twisted sense of feral mercy. Slysdale catches her, but does not shoot. He mocks her, telling her that "honor" is a human delusion, and that the gators only care about survival, claiming she is infected with human sentimentality.\n\nDiscovered Behavior: A terrifying, cold, profound biological silence. Snake Crotch does not lower the rifle, but she does not shoot the scientist. She listens to his post-human monologue. The actor\'s body settles into the heavy, unblinking stillness of an apex predator looking at a diseased carcass. She understands his logic, but views his logic as a cancer. She speaks in a low, wet, guttural whisper that carries the weight of the mud: "You think they are just meat, Slysdale. You think because you took their death, you made them gods. You didn\'t. You took their teeth. A king that cannot die and cannot kill is just a battery. You broke the law of the mud. I am putting the crown back on their heads." She executes the final gator, turns her back on the armed scientist without a shred of fear, and vanishes into the dark. She discovers that she views the technological preservation of life as a fate infinitely worse than a violent, honorable death.',
      },
      {
        id: '2',
        title: 'Instance 2: The Eradication of the Hyperreal (Simo Beeing 002)',
        description:
          'Simo Beeing (002), the Feral Coder, attempts to expand his digital simulation by mapping the deep sloughs using Zap Applebrooke\'s autonomous, buzzing LiDAR drones. The drones hover over Snake Crotch\'s territory, projecting red laser grids onto the sacred nesting mounds.\n\nDiscovered Behavior: Absolute, instantaneous, unhesitating execution of the Exception. Confronted with the ultimate manifestation of the Spectacle and the digital grid, Snake Crotch does not feel fear, nor does she try to understand the machine. She feels the deep, suffocating irritation of a bear swatting a mosquito. The actor must execute a sudden, explosive kinetic movement. She steps out of the brush, raises the sawed-off 10-gauge, and blasts the drone out of the sky into a shower of sparks and plastic. She does not celebrate. She walks over to the smoking wreckage, drives her iron gaff through the battery housing to ensure it is dead, and kicks it into the deepest part of the blackwater. She discovers that she views digital technology not as a threat, but as a pathetic, fragile toy that shatters the moment it touches real physics.',
      },
      {
        id: '3',
        title: 'Instance 3: The Truce of Sovereigns (R.C. Spurl 005)',
        description:
          'R.C. Spurl (005), the Rogue State Trooper, tracks a fleeing cartel runner to the absolute edge of Snake Crotch\'s slough. The runner plunges into the blackwater, thinking he has escaped. Spurl stops at the tree line. Snake Crotch rises from the water, holding her gaff, standing between Spurl and the runner (who is rapidly sinking into the mud, surrounded by her gators). Spurl does not draw his weapon on her. He looks at her and demands the man be returned to face the moral law.\n\nDiscovered Behavior: A sudden, profound, grounding respect. Snake Crotch views Spurl\'s tarnished badge and rigid spine. She recognizes that Spurl, like her, has abandoned the hypocritical bureaucracy of the state and operates on absolute, personal decree. The actor\'s severe, feral posture softens fractionally. She does not judge his uniform; she respects his jurisdiction. She looks at the drowning cartel runner, then looks back at Spurl. "He crossed the line, Trooper. The mud claimed him. The law of the asphalt ends at the cypress root." When Spurl nods, accepting the Nomos, and turns away, she discovers that she honors the borders of men who are willing to enforce them with their own blood.',
      },
    ],
    details: [
      {
        label: 'Point-of-View Work (The Internal Monologue)',
        content:
          'When Snake Crotch is submerged up to her neck in the pitch-black, ninety-degree water of the oxbow, waiting in absolute silence as a corporate airboat searches the surface above her, what is her continuous, unspoken internal voice?\n\n"Listen to the engine. Clumsy. Loud. They bring their machines into the dark because they are terrified of what is underneath them. They think their papers and their laws protect them. The law is a lie. The only truth is the jaw snapping shut. They are poisoning the aquifer, they are starving the basin, and they think they have won. But I am seeding the winter. When the grid fails, when their screens go black and their helicopters run out of fuel, the cold will come. The weak men will freeze. But my children will sleep under the ice. My children will wake up when the world is quiet again, and they will eat the bones of the CEOs. I am the mother of the world that comes next. Let the boat pass. We have all the time in the world."',
      },
      {
        label: 'The Divergence List',
        content:
          '* Snake Crotch believes her Schmittian Friend/Enemy distinction makes her an enlightened, objective force of nature. The truth is, her absolute refusal to participate in the human race is a massive trauma response; she is profoundly, agonizingly lonely, trapped in a feral prison of her own design because she failed to protect her human family in the past.\n* Snake Crotch believes her alligators are the Katechon, the saviors of the earth. The truth is, she is projecting her own desperate need for control onto a reptilian predator that would eat her if she fell unconscious. She is a grieving mother playing God with monsters.\n* Snake Crotch believes she is immune to the civilized world. The truth is, if she ever encounters a force that forces her out of the mud and demands that she actively, passionately grieve for the fragility of the earth (rather than just violently defending it), her cold-blooded armor will shatter, and she will be forced to admit that she is still a bleeding human being.',
      },
    ],
  },
  {
    number: '6',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE URSINE MATRON & APEX SUBMERSION',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the compost-mixing activity to isolate the biomechanical architecture of the character. How does a woman walk, sit, and breathe when her body is the physical anchor for absolute, feral, cold-blooded sovereignty?',
    details: [
      {
        label: 'The Physical Baseline: The Ursine Matron and the Apex Submersion',
        content:
          'Snake Crotch\'s physical life is defined by extreme, heavy, unyielding, liquid density. She completely rejects the fast, frantic, kinetic, upright energy of the civilized world. She moves like a massive, ancient bear walking through a river.\n\n* The Posture (The Ursine Matron): The actor must center their energy deep in the pelvis and the thighs. Her center of gravity is terrifyingly low. Her shoulders slope forward heavily, her neck jutting out, keeping her head low to the ground. She does not stand with aristocratic pride; she stands with the heavy, unmovable, sloping bulk of an apex predator that has nothing to prove.\n* The Gait (The Apex Submersion): When she walks, she does not stomp or march. She moves with a slow, heavy, liquid silence. The actor must roll their steps from the outside of the foot to the inside, keeping the knees perpetually bent. She moves through the brush without snapping a twig. Even on dry land, she walks as if she is pushing through waist-deep water, her movements possessing a viscous, terrifying, unstoppable momentum.\n* The Ocular Reality (The Reptilian Stare): Snake Crotch does not use eye contact to connect, negotiate, or express emotion. She uses it to track prey. The actor must drastically reduce their blink rate to almost zero. When someone speaks to her, she looks at them with the heavy, unreadable, crushing, unblinking clarity of an alligator waiting just below the surface. The eyes are utterly devoid of mammalian warmth.\n* The Vocal Impediment (The Mud Guttural): She completely eradicates high-pitched emotionality, frantic pacing, or human pleading from her voice. She speaks in a low, wet, gravelly, guttural bass that seems to bubble up from her chest. Her phrasing is exact, brutal, and primitive. She does not use modern contractions or slang. She speaks like a creature that only uses words when violence is temporarily inconvenient.',
      },
      {
        label: 'Drilling the Impediment',
        content:
          'The actor must practice moving through a physical space under the constraint of absolute, monolithic, cold-blooded silence.\n\n* The Drill: The actor must engage in a high-stakes, emotionally charged scene with a partner who is weeping, screaming, and attempting to physically demand comfort or answers from them, invading their space.\n* The Impediment: The actor playing Snake Crotch must maintain the Ursine Matron posture, absolutely refusing to step back, yield space, or offer comfort. Simultaneously, they must process the partner\'s emotional breakdown with the Reptilian Stare, observing the weeping partner with cold, clinical fascination, completely suppressing any human instinct to accommodate or flinch. The actor must prove that raw, performative human emotion simply bounces off her scales.',
      },
      {
        label: 'The Portability Check',
        content:
          'Would this heavy, grounded, unblinking, liquid physicality work for Pulpwood McQuiag (018), the Lord of Rust who is also a massive, territorial force?\n\n* The Test: No. Pulpwood is heavy, but Pulpwood\'s rigidity is calcified and roaring. Pulpwood stomps his dead leg, crashes his iron, and bellows at the sky to drown out his shame. Snake Crotch is liquid and silent. Her power comes from her invisibility and her submersion. Pulpwood wants to build a wall of junk to hide behind; Snake Crotch wants to pull you under the water. The physical choice is earned because it is uniquely rooted in the biological reality of the swamp and the Schmittian concept of the Nomos.',
      },
    ],
  },
  {
    number: '7',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'THE LEVIATHAN COLLISION & REPETITION',
    objective:
      'We place this heavy, liquid, feral architecture into direct dramatic collision with its absolute philosophical, biological, and political antithesis: the sterile, technological, conquering arrogance of the Hobbesian Leviathan.',
    details: [
      {
        label: 'The Textual Encounter',
        content:
          'It is 3:00 AM in the suffocating darkness of the blackwater oxbow. Daughtry, the Hobbesian Leviathan, has sent his lead corporate trapper into the slough. The trapper is wearing Kevlar, night-vision goggles, and holding an automatic weapon, standing on the edge of the sacred nesting mounds, holding a heavy steel capture-snare. The trapper is communicating with his team via a throat-mic, attempting to cage the wild. Snake Crotch has silently risen from the blackwater directly behind him, entirely undetected. She holds a heavy iron meat-gaff.',
      },
      {
        label: 'The Execution as Repetition',
        content:
          'The actor playing Snake Crotch must never deliver her lines as an angry activist, a screaming swamp-witch, or a frightened victim. She must process the trapper\'s technological armor and arrogant invasion with microscopic, terrifying, cold-blooded precision, treating his reliance on "the state" and "technology" as a pathetic, hilarious, deeply insulting illusion.\nWhen the trapper speaks into his mic about "securing the asset," Snake Crotch must process his words as the buzzing of an insect. Every line she delivers must be a heavy, crushing, biological rejection of his reality. She speaks with the patient, terrifying warmth of the abyss closing over a drowning man\'s head.',
      },
      {
        label: 'The Specific Substitution',
        content:
          'For the actor playing Snake Crotch, the corporate trapper cannot be treated simply as a dangerous, armed mercenary.\n\n* The Substitution: The actor must substitute the trapper for a fragile, blind, arrogant, newborn mouse that has accidentally wandered into a cage containing a starving, massive python, and the mouse is squeaking, believing it owns the cage.\nWhen Snake Crotch speaks, she does not raise her voice. She steps out of the water, the mud sliding silently off her waders. She establishes the Ursine Anchor. She hooks the heavy iron gaff casually over her shoulder. She delivers her manifesto on the State of Exception in a wet, guttural whisper directly into the back of the trapper\'s neck.',
      },
    ],
    quote:
      'You brought a radio to a mud fight, boy. You think your boss in the city owns this dirt because he has a piece of paper. He doesn\'t. Your laws end where the water gets too deep to stand. You came into the nursery to steal a god and put it in a cage. But there are no cages down here. There is only the jaw. Tell your radio goodbye.',
  },
  {
    number: '8',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'THE SOVEREIGN REFLEX & COMBAT GROUNDING',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie panic when the technological reality violently breaches her primitive perimeter.',
    details: [
      {
        label: 'The Verification Check',
        content:
          'During the confrontation, the trapper realizes that he has been outmaneuvered. Driven to absolute desperation and trained tactical reflex, the trapper snaps. He executes a sudden, vicious, kinetic movement. He spins around, dropping the snare, and attempts to swing the barrel of his automatic weapon directly at Snake Crotch\'s chest, intending to unload a burst of suppressive fire, relying on the overwhelming lethality of modern engineering to survive the swamp.\n\n* Did the physical choice survive? Did the actor maintain the Ursine Matron posture? Did she scream, dive for cover in a panic, or engage in a cinematic martial-arts block?\n* The Failure Point: If the actor playing Snake Crotch gasps, jumps backward, throws her hands up in a frantic block, or shows standard human adrenaline and panic, the entire architecture of the character has collapsed. If she fights or cowers like a normal human trying to survive a gunfight, she is just a victim. She has abandoned the absolute superiority of the Sovereign.',
      },
      {
        label: 'The Correction (Rebuilding the Foundation)',
        content:
          'When the physical assault occurs, Snake Crotch\'s trauma response must be profoundly philosophical, calcified, and terrifyingly cold, not protective of her own flesh.\n\n* The Physical Rebuild: When the gun barrel swings toward her, Snake Crotch\'s muscles must not contract into a defensive, cowering ball. The actor must execute a sudden, blindingly intense physiological grounding. She does not step back. She steps inside the arc of the weapon.\n* The Internal Shift: The gun is not a physical threat to her life; it is the ultimate, pathetic, predictable confirmation of the machine\'s failure. When the state\'s armor fails, the consumer resorts to crude physics. She feels no fear; she feels absolute, soaring, cold-blooded vindication.\n* The Execution: The actor must not blink. She does not cry out. With a single, brutal, shockingly fast kinetic movement, she drives the heavy iron hook of the meat-gaff directly into the Kevlar webbing of the trapper\'s tactical vest, catching the fabric, and uses her massive, low-centered weight to violently, effortlessly yank the man off his feet, plunging him face-first into the suffocating, sulfurous mud of the slough before he can pull the trigger.\n* The Result: She places her heavy, mud-caked boot squarely on the back of his neck, pinning his face beneath the blackwater. She speaks over the desperate splashing, her voice a low, terrifying, utterly unbothered flatline.',
      },
    ],
    quote: 'You are in the Exception now. Breathe the mud.',
  },
  {
    number: '9',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'WARDROBE, HARDWARE & THE AURA OF THE MUD',
    objective:
      'Only now, after the internal reality of the Ursine Matron, the Reptilian Stare, and the esoteric obsession with Schmitt are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare her absolute, jarring, aggressive commitment to the filthy, ruined, feral reality of the swamp, hiding the profound political theologian within the mud-stained shell.',
    cards: [
      {
        title: 'The Silhouette (The Armor of the Mud)',
        content:
          'She completely rejects modern, tailored clothing. She wears heavy, dark-green, rubberized chest waders, permanently stained and caked with dried red clay, sulfurous mud, and the white residue of pulverized eggshells. Over the waders, she wears a heavy, oversized, moth-eaten wool sweater or a tattered canvas coat, offering a bulky, ursine, genderless silhouette.',
      },
      {
        title: 'The Hardware (The Analog Arsenal)',
        content:
          'She carries no cell phone or radio. Her weapons are brutal, analog, and heavy. A heavy, rusted iron meat-gaff hook hangs from a leather strap on her shoulder. A short, brutal, sawed-off 10-gauge shotgun is holstered in a crude PVC-pipe scabbard on her back. She frequently drapes herself in high-tech, military-grade thermal-camo netting (gifted by Janky Boonaky), wearing the future\'s technology like a primitive tribal cloak.',
      },
      {
        title: 'The Grooming & Hands',
        content:
          'Her hair is long, graying, and matted into thick, feral dreadlocks by swamp water and sweat, tied back with a piece of dirty twine. Her skin is deeply tanned, completely leathered by the sun, mapping a thousand mosquito bites and briar scratches. Her hands are massive, the fingernails thick, yellowed, and permanently packed with black mud and dried animal fat.',
      },
      {
        title: 'The Olfactory Reality',
        content:
          'The actor must project the distinct, heavy, suffocating scent profile of the character. Snake Crotch does not smell of cheap perfume, sweat, or modern soap. She smells overwhelmingly of microbial compost, rancid animal tallow, sharp gun oil, and the heavy, musky, undeniable, ancient scent of massive reptiles. She smells like the bottom of the blackwater.',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE ONGOING CRUCIBLE: ADINCE LOUVIN (054)',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Snake Crotch, the ultimate crucible is not a violent confrontation with a trapper, a PR executive, or a state trooper--she has the psychological and philosophical armor to drown all of them. Her crucible is an encounter with an entity who can see entirely through her massive, insulated, Schmittian architecture and expose the terrified, heartbroken, grieving human mother hiding behind the reptilian scales.',
    incidentFile: 'INCIDENT REPORT: SUBSTATION CRUCIBLE // THE CRACKED KATECHON EGG',
    alert:
      'What happens when Snake Crotch, the Sovereign of the Mud, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nSnake Crotch, driven by a rare, agonizing moment of physical vulnerability after finding one of her sacred, cold-hardy alligator eggs cracked and dead in the nest, visits the railway substation of The Crucible. She brings Adince the massive, leathery, pulverized eggshell. She drops it on her anvil. She demands that Adince appraise its biological failure. Snake Crotch expects Adince to marvel at the deep, terrifying, physical proof of the Katechon\'s vulnerability. She wants the mystic to confirm that the environment is poisoned, validating her belief that her violent, isolated war against the state is the only way to save the future.\n\nBut Adince Louvin does not flinch from the dead egg or the feral stare. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the rubber waders, past the mud-caked hands, past the theory of Carl Schmitt, straight through the broken eggshell, and into Snake Crotch\'s eyes.\n\nThe actor playing Snake Crotch must allow her entire, massive, insulated, apex-predator fortress to be systematically, utterly obliterated in this beat.\n\nAdince does not look at the Swamp Matron with awe or fear. She looks at her with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses the scarred, filthy hands entirely, and gently rests her bare, warm palm against Snake Crotch\'s cold, mud-streaked cheek. She tells her the terrifying, clinical truth.\n\nShe speaks in a soft, heartbreaking whisper that cuts through the noise of the swamp in her head like a laser:\n\n"There is no sovereign here, sister. There is no great war against the state. This broken egg, your mud, your axes... they aren\'t the armor of a god. They are the spiritual correspondence of an absolute, paralyzing, suffocating grief. You breed these monsters and you murder men in the dark because you are so profoundly, unspeakably terrified of the fact that you couldn\'t save your own human children from the poison of this world. You hate the city because the city took what you loved. You call these reptiles your kin because a reptile doesn\'t break your heart when it leaves the nest. You aren\'t the mother of the apocalypse, child. You are just a desperately lonely, grieving woman, hiding in the blackwater, punishing the whole world because you are too terrified to admit that you still remember how to cry."',
    details: [
      {
        label: 'The Catastrophic Structural Collapse',
        content:
          'The actor playing Snake Crotch must allow the Ursine Matron and the Reptilian Stare to experience a total, catastrophic structural collapse.\nIf Snake Crotch simply sneers, spits, and walks out, the performance is dead. The scene fails.\nThe actor must let the unshakeable, heavy, rigid spine slowly, involuntarily cave inward under an astronomical, existential weight. The cold, dead, diagnostic eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady, mud-caked hands tremble violently as they reach up, not to strike the mystic, but to frantically, desperately clutch at her own chest, as if her mammalian heart has just been violently restarted.\n\nFor the first time in her existence, Snake Crotch must look at another human being and realize that her entire philosophy is a lie. The Schmittian sovereignty is an illusion. The cold-blooded detachment is just a bandage over a gaping, infected wound of profound, human maternal loss.',
      },
      {
        label: 'The Broken Sovereign & The Wet Sob',
        content:
          'The actor must let out an involuntary, pathetic, breathless gasp--not the wet, guttural growl of an alligator, but the quiet, broken, shuddering, wet sob of a human mother whose ideological cage has just been torn open, leaving her completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, emotional reality. She stumbles backward, abandoning the broken eggshell on the anvil, fleeing the substation not as a triumphant apex predator of the swamp, but as a shattered, weeping ghost who has finally realized that all the mud and all the violence in the world cannot protect a woman from her own desperate need to love and be loved in return.\n\nThe character is never finished. Snake Crotch remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken queen standing in a dirty swamp, staring into the blackwater, desperately trying to hold her breath so she never has to face the terrifying, beautiful vulnerability of her own beating heart.',
      },
    ],
  },
];
