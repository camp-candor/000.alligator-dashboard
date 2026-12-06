import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '021',
  code: 'DOSSIER 0021',
  role: 'THE ROADHOUSE SIREN / THE JUKEBOX GUERRILLA',
  department: 'STARLIGHT LOUNGE // INTELLIGENCE NODE & BYPASS DITCH',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 021',
  status: 'STATUS: ACTIVE SITUATIONIST SABOTEUR // DETOURNEMENT // THE GRANITE ANCHOR',
  name: 'CATHARSIS GALE',
  title: '021: CATHARSIS GALE',
  subtitle:
    'THE ROADHOUSE SIREN / THE JUKEBOX GUERRILLA | PHILOSOPHY: GUY DEBORD (THE SOCIETY OF THE SPECTACLE)',
  systemId: 'SITUATIONIST-DEBORD-021-GALE',
  subJurisdiction: 'WIREGRASS BYPASS DITCH // TIMBER-HAULER ROUTE & INDUSTRIAL FRINGE',
  threatToBiology: 'ABSOLUTE SITUATIONIST DISILLUSIONMENT, DETOURNEMENT & COGNITIVE SHATTERING OF THE SPECTACLE',
  threatToBiologyDetails: {
    summary:
      'The systematic, unblinking refusal of mediated reality and commodified existence; weaponizing 20-second dead-air acoustic detonation, the Diagnostic Gaze, and immovable physical grounding to shatter the consumer spectacle and force human subjects into unmediated reality.',
    dimensions: [
      {
        vector: 'SEMIOTIC DETOURNEMENT & ACOUSTIC COMMODITY SABOTAGE',
        altheusserianConcept: 'Detournement & The 20-Second Dead Air Detonation (Guy Debord)',
        content:
          'Catharsis controls the Starlight Lounge\'s digital jukebox using a hacked service remote kept in her black canvas apron. When corporate promotional managers whip exhausted timber hands into a chemically fueled, synthetic frenzy with Glopratchet-and-vodka, she hits the kill-switch. Plunging the roaring bar into twenty seconds of terrifying, naked dead air forces every patron to confront their own gray, exhausted faces in the mirror behind the bottles--shattering the spectacle of the party and exposing the raw mechanics of their own exploitation.',
      },
      {
        vector: 'THE GRANITE ANCHOR & THE DIAGNOSTIC GAZE',
        altheusserianConcept: 'Refusal of Commodified Emotion & Anti-Spectacle Embodiment',
        content:
          'Completely rejecting the accommodating, frantic kinetic energy and emotional labor of the modern service industry, Catharsis embodies absolute terrestrial immobility. Centering her weight deep in the pelvis and heels, she moves with the unhurried cadence of a museum docent. Her unblinking Diagnostic Gaze performs an active, clinical scan of pupils, jaw spasms, and micro-expressions, treating demanding consumers and corporate avatars as transparent, hollow projections and rendering their performative egos naked and impotent.',
      },
      {
        vector: 'THE TRAUMATIC FARADAY CAGE & PHOBIA OF VULNERABILITY',
        altheusserianConcept: 'The Alienated Spectator & The Emotional Fallout Shelter',
        content:
          'Catharsis\'s militant Situationist critique functions as a calcified psychological armor masking an agonizing trauma response. She insulates herself in a tiny, drafty apartment above the bait shop with black-out felt covering the windows and zero digital screens or smart meters. Terrified of ever surrendering to authentic love or hope only to discover it was another manufactured illusion, she restricts her relationship with The Solitary Pilot (020) to silent physical gestures--anchoring his trembling wrist to the bar because physical, un-televised pain is the only truth she can trust.',
      },
    ],
  },
  operativeFunction:
    'Situationist Detournement, Sonic Commodity Sabotage, Jukebox Guerrilla Warfare, and Uncompromising Observational Immunity to the Spectacle',
  apparatusAlignment:
    'Guy Debord (The Society of the Spectacle, 1967) // Situationist International // Radical Refusal of Commodified Representation',
  pathologicalDefense:
    'The Granite Anchor & Diagnostic Monotone Masking a Massive Trauma Response, Profound Isolation & Terror of Relational Vulnerability',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING PULSE',
    value: '52 BPM // GRANITE ANCHOR',
    subtext: 'Deep Pelvic Grounding / Complete Suppression of Modern Startle Reflex',
    status: 'nominal',
  },
  {
    label: 'EMOTIONAL COMPLIANCE',
    value: '0.000 (ERADICATED)',
    subtext: 'Zero Customer-Service Flattery / Refusal to Perform for Currency',
    status: 'eradicated',
  },
  {
    label: 'OCULAR VECTOR',
    value: 'THE DIAGNOSTIC GAZE',
    subtext: 'Unblinking X-Ray Clarity / Micro-Expression & Pupil Scan',
    status: 'active',
  },
  {
    label: 'VOCAL CADENCE',
    value: 'FLATLINE ALTO',
    subtext: 'Low Resonant Monotone / 3-Second Lethal Psychological Pause',
    status: 'nominal',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'DETOURNEMENT_REMOTE',
    state: 'WEAPONIZED',
    protocol: 'Hacked Digital Jukebox Remote / 20s Dead Air Detonation',
    active: true,
  },
  {
    token: 'GRANITE_ANCHOR',
    state: 'UNBLINKING',
    protocol: 'Deep Pelvic Grounding & Immovable Terrestrial Dominance',
    active: true,
  },
  {
    token: 'DIAGNOSTIC_GAZE',
    state: 'ACTIVE',
    protocol: 'Invasive Ocular Scan / Micro-Expression Evisceration',
    active: true,
  },
  {
    token: 'FLATLINE_ALTO',
    state: 'ACTIVE',
    protocol: 'Low Resonant Monotone / 3-Second Psychological Pause',
    active: true,
  },
  {
    token: 'MICRO_EVASION_REFLEX',
    state: 'WEAPONIZED',
    protocol: '2-Inch Head Tilt / Zero-Adrenaline Physical Vindication',
    active: true,
  },
  {
    token: 'ANALOG_BLACKOUT_ENCLAVE',
    state: 'SOVEREIGN',
    protocol: 'Bait-Shop Attic / Felt-Lined Windows / Zero Smart Meters',
    active: true,
  },
  {
    token: 'PILOT_MECHANICAL_DAMPENER',
    state: 'ACTIVE',
    protocol: 'Palm-to-Wrist Grounding / Unmediated Neurological Solidarity',
    active: true,
  },
  {
    token: 'BRAND_IMMUNITY',
    state: 'ACTIVE',
    protocol: 'Total Refusal of Zap Applebrooke & Glopratchet Slogans',
    active: true,
  },
  {
    token: 'TRAUMATIC_FARADAY_CAGE',
    state: 'DEVOURING',
    protocol: 'Suffocating Terror of Love, Hope & Relational Vulnerability',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'Zap Applebrooke',
    role: 'PR Architect & Brand Sovereign',
    recordId: '004',
    quote:
      'The barmaid is a cancer on regional sentiment. I offered her a corporate marketing position--salary, health plan, company truck--and she told me my life was a three-minute industrial commercial that nobody was watching. She doesn\'t want the brand. She doesn\'t want the money. You can\'t bribe someone who prefers the dark.',
  },
  {
    name: 'Simo Beeing',
    role: 'The Feral Coder',
    recordId: '002',
    quote:
      'She walked over to my corner booth and slammed a filthy glass ashtray overflowing with butts right beside my keyboard. She told me I was just writing subtitles for the television show playing in my own head, building a digital cage inside a physical cage. She has zero respect for the purity of the simulation.',
  },
  {
    name: 'Charity Vaughn',
    role: 'The Generational Crone & Ellulian Saboteur',
    recordId: '003',
    quote:
      'Catharsis is my eyes and ears along the bypass ditch. While the men in suits perform their grand public theater, the girl cleans glasses and watches the truth float down the gutter. She understands what I understand: when you stop listening to the broadcast, the machine loses its teeth.',
  },
  {
    name: 'The Solitary Pilot',
    role: 'Clandestine Aviator',
    recordId: '020',
    quote:
      'When my spine locks and my right hand is shaking from the lightning strike, she doesn\'t ask how my run went. She doesn\'t talk. She slides black coffee across the zinc, sets down an ashtray, and rests her palm flat against my wrist. A mechanical dampener. She\'s the only un-televised thing left in this whole county.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'Given Circumstances',
    tag: 'LOGISTICAL & RELATIONAL REALITY // GUY DEBORD',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and relational reality. The actor must entirely discard the modern, service-industry instinct to "accommodate" or "perform." Catharsis views hospitality as a degrading form of emotional prostitution.',
    details: [
      {
        label: 'Objective Facts',
        content:
          '* Catharsis works at the Starlight Lounge. The neon sign outside has hummed with a cracked transformer for twelve years. The air inside smells of cheap fry-grease, stale draft beer, and the hot citric reek of Glopratchet mixed into rail bourbon.\n* The bar is the intelligence node on the border between Zap Applebrooke\'s commercial empire and the dark, un-surveyed bottomlands. Every transaction, illicit deal, and corporate secret crosses her bar.\n* She practices Debord\'s tactic of detournement--taking the signs, slogans, and images of the dominant spectacle and turning them inside out to expose their underlying bankruptcy.\n* She controls the bar\'s digital music box via an old, hacked service remote, using it to wage psychological warfare on the patrons.\n* She lives in a tiny, drafty apartment above the bait shop behind the lounge. The windows are lined with heavy black-out felt. There is no television, tablet, or smart meter in the rooms. It is a completely un-monitored, analog pocket.\n* She is intimately involved with The Solitary Pilot (020). Their relationship is stripped of all cinematic romance; it is a shared, bone-deep weariness, a mutual refusal to participate in the illusion.',
      },
      {
        label: 'What The Character Believes (The Internal Reality)',
        content:
          '* Catharsis believes that the county isn\'t suffering from poverty or bad politics; it is suffering from a terminal loss of reality. The people are atomized consumers consuming their own loneliness together.\n* She believes that "celebrities" and corporate elites (like Zap Applebrooke) are hollow agents whose entire existence is dedicated to modeling compensatory consumption for the miserable masses.\n* She believes that any attempt to "perform" emotion--anger, joy, or sex appeal--is playing into the hands of the machine. The only radical act left is the absolute refusal to pretend.\n* She views the Pilot\'s physical damage--his shaking hands, his crushed vertebrae--as the only authentic, un-televised wreckage left in the basin.',
      },
      {
        label: 'What Others Say About Her',
        content:
          '* Zap Applebrooke (004): The PR Architect despises Catharsis because she refuses to be enchanted by his Spectacle. When he offered her a corporate marketing position, she told him his life was a three-minute industrial commercial that nobody was watching. Zap fears her immunity to his brand.\n* Simo Beeing (002): The Feral Coder views her bar as a primitive watering hole for biological apes. Catharsis views Simo\'s digital simulation as the most pathetic branch of the Spectacle--a boy building a digital cage inside a physical cage.\n* Charity Vaughn (003): The Generational Crone uses Catharsis as her eyes and ears along the bypass. Charity respects Catharsis because the barmaid fights with cold, un-televised reality rather than public theater.',
      },
      {
        label: 'The Gap (The Engine of the Character)',
        content:
          'Catharsis believes she is an enlightened, untouchable observer, standing safely outside the pathetic, glittering cage of the Spectacle, immune to the delusions that have enslaved the rest of the county. The reality--the tragic, profoundly buried gap the actor must navigate--is that her absolute, Situationist detachment is a massive, agonizing trauma response. She refuses to participate in the illusions of love, community, or hope because she is absolutely terrified of being disappointed by them again. She hides in her blacked-out apartment and limits her relationship with the Pilot to silent gestures because if she ever actually surrendered to the vulnerability of a grand, sweeping, cinematic emotion, and it turned out to be just another lie, her mind would shatter. She plays the cold, clinical docent of the museum because she is too heartbroken to live in the real world.',
      },
    ],
  },
  {
    number: '2',
    title: 'Want, Obstacle, Relationship',
    tag: 'TACTICAL OBJECTIVE & IMMEDIATE ENVIRONMENTAL DISRUPTION',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Guy Debord into a specific, high-stakes, actionable beat. The critique of the Spectacle must be grounded in tactical, interpersonal domination and immediate environmental disruption.',
    details: [
      {
        label: 'The Specific Want (The Objective)',
        content:
          'It is midnight on a Friday at the Starlight Lounge. The bar is packed. Zap Applebrooke (004) has sent a team of polished, polo-shirt-wearing regional managers into the bar. They are handing out promotional merchandise, buying rounds of Glopratchet-and-vodka, and whipping the exhausted timber workers into a compliant, chemically fueled, celebratory frenzy. The room is loud, frantic, and completely artificial.\nIn this exact beat, Catharsis wants to execute a devastating, psychological detournement. Her objective is not to yell at the managers or physically throw them out. Her objective is to reach under the counter, hit the hacked service remote, kill the pulsing synth beats of the digital jukebox, and flood the bar with twenty seconds of absolute, terrifying, unedited dead air. She wants to force the entire room to look at their own gray, exhausted faces in the mirror behind the bottles, shattering the illusion of the party and forcing them to confront the agonizing reality of their own exploitation.',
      },
      {
        label: 'The Concrete Obstacle',
        content:
          'The desperate, chemical momentum of the crowd. The timber hands want the illusion. They need the Glopratchet and the neon lights to forget their debts and their aching backs. When the music dies, they do not wake up enlightened; they wake up angry. A massive, drunk timber cutter slams his fist on the bar, demanding that Catharsis turn the music back on and "make it feel like a party." The obstacle is a human being actively fighting to remain asleep inside the Spectacle.',
      },
      {
        label: 'Relationship Mapping',
        content:
          '* From the Crowd: Catharsis needs absolute, shivering, uncomfortable silence. She relates to the crowd not as customers, but as sleepwalking addicts who need to have a bucket of ice water thrown in their faces.\n* From the Jukebox Remote: She relates to the small plastic remote as a detonator. It is her primary weapon of mass disillusionment.\n* From the Corporate Managers: She relates to Zap\'s men with profound, clinical disgust. They are not humans; they are walking billboards, infectious vectors of the Spectacle.',
      },
    ],
  },
  {
    number: '3',
    title: 'Personalizing the Circumstances',
    tag: 'THE MAGIC IF & ERADICATION OF EMOTIONAL LABOR',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a woman who views all modern social interaction as a grotesque, choreographed lie. The actor must completely eradicate the instinct to "people-please" or project warmth.',
    details: [
      {
        label: 'The "Magic If"',
        content:
          'If I genuinely, physically believed that every smile, every laugh, and every boast in a crowded room was completely fake--a desperate performance put on by people who were secretly dying of loneliness inside--how would I look at them?\nI would not smile back. I would look at them with the cold, unblinking clarity of an x-ray machine. I would feel a deep, heavy exhaustion watching them burn calories on a lie.\nIf a man demanded that I flirt with him, pour him a drink, and validate his ego because he had five crumpled dollar bills in his hand, how would I react? I would not feel threatened. I would feel a profound, devastating pity. I would look at the five dollars, look at his desperate face, and feel the exact same sensation a doctor feels when a terminal patient begs for a sugar pill.\nThe physical sensation of this belief is absolute, grounded, heavy immobility. My body is a concrete pillar. The noise, the neon, and the frantic energy of the bar wash over me like dirty water, but I do not absorb a single drop of it. I am the only authentic object in the room.',
      },
      {
        label: 'Pre-Story Improv Focus (The Crucible: The "Service Strike")',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the weaponization of refusal and the eradication of emotional labor.\n\n* The Exercise: The "Service Strike." The actor is placed behind a table (the bar) in a rehearsal room. Five other actors are instructed to approach the table as loud, demanding, energetic customers. They are instructed to flirt, complain, demand attention, tell jokes, and try desperately to provoke a reaction (positive or negative) from the actor playing Catharsis.\n* The Task: The actor playing Catharsis must serve the customers (hand them props), but must do so with zero percent emotional compliance.\n* The Psychological Condition: The actor must completely suppress the "customer service" reflex. They must not smile. They must not sigh in annoyance. They must not make conversational eye contact. They must perform the physical task with robotic, heavy efficiency, while looking at the frantic customers with a gaze of pure, diagnostic emptiness. When a customer demands to know why she is being so cold, the actor must stop, look the customer directly in the eye, and deliver a devastating truth about the customer\'s insecurity in a flat, unbothered monotone. When the actor can make a room full of energetic people feel profoundly awkward, self-conscious, and silent simply by refusing to validate their performance, the baseline of the Roadhouse Siren is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'Physical Grounding',
    tag: 'INDEPENDENT ACTIVITY // FORMICA, BLEACH & HEAVY MUGS',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, unglamorous, and greasy reality of the roadhouse, providing a stark physical contrast to the elevated, philosophical nature of her observations.',
    details: [
      {
        label: 'The Independent Activity: Formica Bar at 1:00 AM',
        content:
          'Catharsis is standing behind the scarred Formica bar of the Starlight Lounge at 1:00 AM.\n\n* The Task: She must manually clean and restock a heavy, overloaded bussing tub full of thick glass beer mugs. She must dump the warm dregs and cigarette butts from the glasses into a trash can, plunge each heavy glass into a sink of scalding hot, bleach-scented water, scrub the rim with a stiff brush, rinse it in a cold sanitizer sink, and slam it upside down onto a rubber mat to drain.\n* The Physical Constraints: The glasses are heavy and slick with soap. The water is painfully hot. The bar is crowded; patrons are constantly leaning over the counter, yelling for drinks, waving money, and spilling Glopratchet on her workspace.\n* The Execution: The actor must perform this grueling, repetitive, wet physical task with absolute, terrifying, unhurried efficiency. She does not rush to serve the yelling men. She dictates the pace of the room. When a patron spills a drink near her sink, she does not curse; she stops scrubbing, takes a gray, bleach-soaked towel, and wipes the spill with a slow, heavy, deliberate motion, forcing the patron to move his arms out of her way. This activity drills the core physical paradox of the character: executing endless, greasy, biological labor while maintaining a mind that operates on pure, clean, philosophical critique.',
      },
    ],
  },
  {
    number: '5',
    title: 'Discovering Psychology (Never Assigning It)',
    tag: 'BEHAVIOR UNDER STIMULI // ZAP, SIMO, THE PILOT & THE MONOLOGUE',
    objective:
      'We must test Catharsis\'s Debordian philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "goth." We must force the actor into situations where her refusal of the Spectacle clashes violently with the desperate needs of the basin.',
    instances: [
      {
        id: 'INST-01',
        title: 'Instance 1: The Rejection of the Brand (Encounter with Zap Applebrooke 004)',
        description:
          'Zap Applebrooke, the PR Architect, enters the Starlight Lounge when it is empty on a Tuesday afternoon. Wearing his pristine seersucker suit, he attempts to charm Catharsis, sliding a folder across the Formica offering a corporate marketing position--salary, health plan, company truck--to partner the bar and wear the polo shirt.\n\n* Discovered Behavior: A terrifying, cold, profound ontological amusement. Catharsis does not yell. Her body settles into absolute, heavy relaxation. She wipes the counter with her gray, bleach-soaked towel and speaks in a flat, unbothered monotone:\n"You think you\'re a king, Zap, but you\'re just a billboard. You want to give me a truck and a shirt so I can be an extra in your commercial. Your entire life is a three-minute industrial ad that nobody is watching. You don\'t have a soul; you have a brand identity. Keep the health plan. I\'d rather rot in the dark than smile for your camera."\nShe discovers that she takes profound, icy joy in completely immunizing herself against the county\'s most powerful man by simply refusing to want what he is selling.',
      },
      {
        id: 'INST-02',
        title: 'Instance 2: The Critique of the Escape (Encounter with Simo Beeing 002)',
        description:
          'Simo Beeing, the Feral Coder, enters the lounge when his barn batteries drop below threshold. Sitting in the corner booth over a single water, he boasts that his simulation is pure and that he is escaping the filth of the physical world.\n\n* Discovered Behavior: Absolute, clinical, devastating pity. Confronted with Simo\'s digital hyperreality, Catharsis feels the suffocating exhaustion of watching a bird fly into plate glass. She walks to his booth with a filthy glass ashtray overflowing with butts, slams it down right next to his pristine keyboard, and leans over him:\n"You think you\'re outside the machine, Simo, but you\'re just writing subtitles for the television show they got running in your head. You\'re building a digital cage inside a physical cage. You\'re so terrified of the mud that you\'re turning yourself into a pixel. Turn the screen off and look at the room. This is the only world you get."\nShe discovers that she views digital escapism as the most pathetic, cowardly branch of the Spectacle.',
      },
      {
        id: 'INST-03',
        title: 'Instance 3: The Collision with the Real (Encounter with The Solitary Pilot 020)',
        description:
          'The Solitary Pilot walks in at 1:30 AM after a brutal, evasive smuggling run. Covered in red dirt and turbine oil, his vertebrae locked in spasm, his right hand visibly trembling from the lightning strike, he sits at the end of the bar looking broken, exhausted, and real.\n\n* Discovered Behavior: A sudden, profound, grounding intimacy. The razor-sharp critic drops her armor in a massive physiological softening. She doesn\'t ask about his night; asking is a customer-service performance. She draws a heavy mug of black coffee, slides an un-dented tin ashtray down the zinc, and reaches across the bar--smelling of lemon disinfectant and draft beer--to rest her palm flat against the back of his trembling, scarred wrist. Not squeezing with pity, but adding mechanical weight. An immovable dampener anchoring his flesh to the table. She discovers that silent, un-televised pain is the only language left that she can trust.',
      },
    ],
    details: [
      {
        label: 'Point-of-View Work (The Internal Monologue at 2:00 AM)',
        content:
          '"Look at him. He worked fourteen hours in the heat, risking his spine and his lungs, just so he could come in here, hand me a piece of paper, and buy back a tiny sliver of his own life in the form of a chemical high. He doesn\'t even know who he is anymore. He only knows what the neon signs tell him he should be. The whole county is asleep. They are dreaming a dream written by men in glass buildings. They think the fighting, the drinking, the trucks, and the guns make them real men. It\'s all a script. A pathetic, exhausted script. If I turned the lights on and smashed the mirror, they would all dissolve into dust. The Pilot is the only one who knows the script is a lie. His hands shake because his body is trying to reject the program. I will sit in the dark with him. I will hold his hand. And we will wait for the television to finally turn off."',
      },
      {
        label: 'The Divergence List (Where Dogma Clashes with Human Vulnerability)',
        content:
          '* Catharsis believes her Situationist critique makes her an enlightened, objective observer. The truth is, her absolute refusal to participate in the world is a massive trauma response; she is profoundly, agonizingly lonely, trapped in an emotional Faraday cage of her own design because she is terrified of being hurt.\n* Catharsis believes her relationship with the Pilot is pure and authentic. The truth is, she is terrified of his flying. She views his desire to vanish into the sky as just another desperate escape, an addiction to the ultimate image of solitary freedom that will eventually leave his machine burned to carbon in a blackwater ditch. She loves him, but she is waiting for him to die.\n* Catharsis believes she is immune to the Spectacle. The truth is, if she ever encounters a force that forces her out from behind the bar and demands that she actively, passionately participate in the survival of the basin (rather than just critiquing it), her cool, detached armor will shatter, and she will be forced to admit that she doesn\'t know how to live in the light.',
      },
    ],
  },
  {
    number: '6',
    title: 'Deriving the Physical Choice',
    tag: 'BIOMECHANICS // THE GRANITE ANCHOR & THE DIAGNOSTIC GAZE',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the glass-washing activity to isolate the biomechanical architecture of the character. How does a woman walk, sit, and breathe when her body is the physical anchor for absolute, unblinking, philosophical refusal?',
    details: [
      {
        label: 'The Physical Baseline: The Granite Anchor and the Diagnostic Gaze',
        content:
          'Catharsis\'s physical life is defined by extreme, unrelenting, heavy immobility. She completely rejects the bouncing, accommodating, frantic kinetic energy of the modern service industry. She moves like a gargoyle watching a city burn.\n\n* The Posture (The Granite Anchor): The actor must center their energy deep in the pelvis and the heels. When she stands behind the bar, she plants her feet shoulder-width apart, resting her hands flat on the Formica. She does not shift her weight from foot to foot. She does not cross her arms defensively. She occupies space with absolute, terrestrial dominance, drawing power from the earth.\n* The Gait (The Deliberate Glide): When she walks the length of the bar, she does not hustle. She moves with a slow, heavy, measured, and perfectly rhythmic stride. She forces the frantic, thirsty men to wait on her exact, unhurried cadence.\n* The Ocular Reality (The Diagnostic Gaze): Catharsis does not use modern, accommodating eye contact. She does not nod, smile, or widen her eyes to feign interest. When a patron complains or flirts, the actor must project the sensation of an active, clinical scan. Her eyes track the micro-expressions, the twitching jaw, the pupil dilation. It is an unblinking, invasive, devastating gaze that makes the subject feel instantly, psychologically naked.\n* The Vocal Impediment (The Flatline Alto): She completely eradicates vocal fry, frantic pacing, high-pitched laughter, or emotional shrillness from her voice. She speaks in a low, resonant, perfectly modulated alto. Her phrasing is exact, mathematical, and devoid of filler words. She uses silence as a weapon, allowing a terrifying three-second pause before answering any stupid question, forcing the other person to drown in their own anxiety.',
      },
      {
        label: 'Drilling the Impediment & The Portability Check',
        content:
          '* The Drill: The actor engages in a high-stakes, emotionally charged scene with a partner weeping, screaming, and demanding comfort or drinks. The actor must maintain the Granite Anchor, absolutely refusing to step back, yield space, or offer comfort, while tilting the head slightly to clinically "record" data with the Diagnostic Gaze.\n\n* Portability Check (Catharsis vs. Janky Boonaky 016): Would this physicality work for Janky Boonaky, the Cybernetic Madam? No. Janky is a cybernetic sovereign--her hands and head move with the blinding, frictionless speed of a quantum computer to extract data to build a future. Catharsis is the Situationist critic whose entire body moves with the heavy, mechanical friction of a museum docent to prove the future is already dead. Janky wants to hack you; Catharsis wants to turn off your music and watch you cry in the mirror.',
      },
    ],
  },
  {
    number: '7',
    title: 'Bringing It to Text and Partner',
    tag: 'DRAMATIC COLLISION // TEXTUAL REPETITION & SUBSTITUTION',
    objective:
      'We place this heavy, clinical, unyielding architecture into direct dramatic collision with its absolute philosophical, biological, and economic antithesis: the frantic, chemically fueled, desperate performance of the blue-collar consumer.',
    quote:
      'You ain\'t thirsty, honey. You\'re just bored because you worked fourteen hours to buy back a piece of the afternoon you gave to a man who wouldn\'t stop his car if you caught fire in the ditch. You\'re drinking poison out of a can because a billboard told you it makes you a man. Look at your face in that mirror. You\'re exhausted. You\'re dying. Don\'t look at me to make it feel like a party. I pour the drinks. I don\'t write the script.',
    details: [
      {
        label: 'The Textual Encounter & Execution as Repetition',
        content:
          'Friday midnight at the Starlight Lounge. The bar is packed with exhausted timber cutters fueled by Glopratchet and cheap bourbon. The digital jukebox pulses with aggressive synth beats. A massive, drunk timber cutter slams his black Glopratchet can down on the bar, points a thick scarred finger at Catharsis, demanding to know why she isn\'t smiling, why she\'s so cold, and ordering her to turn the music up and "make it feel like a party."\n\nThe actor must never deliver lines as a defensive bartender or screaming bouncer. She processes his aggressive performance with microscopic, terrifying philosophical precision, treating his reliance on the "party" and the "brand" as a pathetic, deeply insulting illusion. She speaks with the patient, terrifying warmth of a coroner reading a toe tag.',
      },
      {
        label: 'The Specific Substitution & Jukebox Remote Detonation',
        content:
          'The actor must substitute the drunk timber cutter for a deeply psychotic, starving, emaciated dog furiously chasing its own tail until it bleeds, barking at its own shadow, completely unaware that it is locked inside a cage. Catharsis is the cold, unfeeling veterinarian who has arrived to put the dog to sleep.\n\nWhen he demands she smile, Catharsis leans her heavy forearms on the Formica (Granite Anchor), reaches under the counter, and hits the hacked service remote. The synth beats die instantly, plunging the roaring bar into twenty seconds of absolute, naked dead air. Looking him dead in the eyes, her voice drops into the flat, devastating alto delivery of the unmediated truth.',
      },
    ],
  },
  {
    number: '8',
    title: 'Verification and Correction',
    tag: 'PRESSURE TEST & SURVIVAL // THE THROWN BEER MUG',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie panic when physical reality violently breaches her perimeter.',
    alert:
      'THE FAILURE POINT: If the actor playing Catharsis gasps, jumps backward, engages in a frantic martial-arts block, or shows standard human adrenaline and panic, the entire architecture has collapsed. If she fights or cowers like a normal bartender trying to survive a brawl, she is just a victim. She has abandoned the absolute superiority of the Situationist Saboteur.',
    incidentFile: 'CRITICAL VERIFICATION INCIDENT: THE 1:15 AM MUG STRIKE',
    quote:
      'You missed. And you owe me eight dollars for the glass. Get out of my bar before I call the man who holds the mortgage on your trailer.',
    details: [
      {
        label: 'The Verification Check: The Feral Assault',
        content:
          'Driven to absolute desperation and embarrassment in front of his friends, the timber cutter snaps. He executes a sudden, vicious, feral movement: grabs the heavy glass beer mug off the counter and hurls it with terrifying, frantic force directly at Catharsis\'s head, screaming a curse, intending to shatter her skull and reclaim dominance over the room.',
      },
      {
        label: 'The Physical Rebuild & Internal Shift',
        content:
          '* The Physical Rebuild: Catharsis\'s muscles must not contract into a defensive, cowering ball. The actor executes a sudden, blindingly intense physiological grounding. She does not duck behind the bar. She executes a minimalistic, perfectly timed micro-evasion--tilting her head exactly two inches to the left, allowing the heavy glass mug to sail past her ear and shatter against the mirror behind the bar.\n* The Internal Shift: The thrown glass is not a physical threat to her life; it is the ultimate, pathetic, predictable confirmation of the Spectacle\'s failure. When the illusion is shattered, the consumer resorts to brute, animal physics. She feels no fear; she feels absolute, soaring, philosophical vindication.\n* The Execution: The glass shatters behind her with an explosive crash. The actor must not blink. A microscopic drop of blood from a flying shard opens a tiny cut on her cheek, but her eyes remain locked on the timber cutter, completely dead and unreadable. She does not flinch. She picks up her gray, bleach-soaked towel and slowly, deliberately wipes the few drops of spilled beer off the Formica where the mug used to be.\n* The Result: She delivers the cold flatline quote into the dead silence. The timber cutter, staring into the absolute, unblinking calm of a woman who just treated a murder attempt like a spilled drink, experiences profound cognitive collapse and stumbles out the door.',
      },
    ],
  },
  {
    number: '9',
    title: 'External Details, Last',
    tag: 'THE ROADHOUSE SIREN AESTHETIC // ANTI-SPECTACLE UNIFORM',
    objective:
      'Only now, after the internal reality of the Granite Anchor, the Diagnostic Gaze, and the esoteric obsession with Debord are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare her absolute, jarring, aggressive commitment to the filthy, ruined, analog reality of the roadhouse, masking the brilliant philosopher within the blue-collar shell.',
    cards: [
      {
        title: 'The Silhouette (The Anti-Uniform)',
        content:
          'Completely rejects tight, revealing barmaid clothing. Wears stark, monochromatic, utilitarian black: a heavy black cotton t-shirt (slightly oversized), tough black denim jeans, and a thick, stained black canvas utility apron tied tightly around her waist as armor.',
        subtext: 'Aggressive rejection of the eroticized service spectacle',
      },
      {
        title: 'Absence of Adornment',
        content:
          'Zero jewelry, zero makeup, and zero bright colors. The complete and aggressive absence of the Spectacle on her own body acts as an intentional visual provocation against consumer display.',
        subtext: 'Monochromatic anti-aesthetic / Diagnostic transparency',
      },
      {
        title: 'The Hardware',
        content:
          'Heavy steel churchkey bottle opener hooked to a retractable wire line on her hip; small, hacked black plastic digital service remote for the jukebox nestled in her front apron pocket.',
        subtext: 'Instruments of biological labor & sonic sabotage',
      },
      {
        title: 'Grooming & Scent Profile',
        content:
          'Dark hair in a blunt, severe, jaw-length bob hiding the sides of her face. Pale skin avoiding the sun; rough, red hands from scalding water and bleach with dry knuckles. Smells overwhelmingly of clinical industrial bleach, lemon disinfectant, stale draft beer, and the faint, bitter ozone tang of the cracked neon sign.',
        subtext: 'A hospital ward operating inside a dive bar',
      },
    ],
  },
  {
    number: '10',
    title: 'Never Actually Finished (The Catalyst of the Void)',
    tag: 'THE ONGOING CRUCIBLE // THE MYSTIC ENCOUNTER & CATASTROPHIC COLLAPSE',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Catharsis Gale, the ultimate crucible is not a violent confrontation with a drunk, a PR executive, or a coder--she has the armor to dissect all of them. Her crucible is an encounter with an entity who can see entirely through her massive, insulated Situationist architecture and expose the terrified, lonely, heartbroken woman hiding behind the bar.',
    alert:
      'THE CATASTROPHIC STRUCTURAL COLLAPSE: The actor playing Catharsis must allow the Granite Anchor and the Diagnostic Gaze to experience total collapse. Her spine involuntarily caves inward; her cold diagnostic eyes widen in suffocating panic; her bleach-burned hands tremble violently, clutching at her chest as if her heart has restarted after 20 years of flatline. She gasps--not in cynical monotone, but in a quiet, broken, shuddering wet sob of a human being whose ideological cage has been torn open.',
    incidentFile: 'THE CRUCIBLE SUBSTATION // ADINCE LOUVIN (054) ENCOUNTER',
    quote:
      'There is no great philosopher here, Catharsis. There is no holy rebellion against the Spectacle. This broken glass, your dark apartment, your dead jukebox... they aren\'t the armor of a realist. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of being loved. You turn off the music and you mock their joy because you are so profoundly, unspeakably terrified that if you ever allowed yourself to hope for a beautiful life, it would be ripped away from you. You hide behind the bar and you watch the Pilot destroy his spine because you think you only deserve to love broken things that are going to die anyway. You aren\'t a warrior of the truth, child. You are just a desperately lonely, grieving girl, standing in a dirty room, punishing the whole world because you are too terrified to admit that you want to step out of the dark and dance.',
    details: [
      {
        label: 'The Ongoing Crucible: Encounter with Adince Louvin (054)',
        content:
          'Catharsis, driven by a rare, agonizing moment of vulnerability after watching the Pilot suffer a bone-crunching spinal spasm on her apartment floor, visits the railway substation of The Crucible. She drops a jagged piece of blue neon glass from the Starlight Lounge\'s broken sign onto Adince Louvin\'s anvil, demanding the mystic engineer appraise its structural failure. Catharsis expects Adince to marvel at the physical proof of the Spectacle\'s decay and validate her clinical detachment.',
      },
      {
        label: 'The Swedenborgian Correspondence & The Laser Whisper',
        content:
          'Adince Louvin puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the black canvas apron, past the bleached hands, past the theory of Guy Debord, straight through the broken neon glass, and into Catharsis\'s eyes with crushing, infinite maternal sorrow. Bypassing the bleached hands, Adince rests her bare, warm palm against Catharsis\'s cold cheek and delivers the devastating, laser-accurate truth.',
      },
      {
        label: 'The Shattered Siren: Fleeing into Reality',
        content:
          'For the first time, Catharsis realizes that her entire philosophy is a defensive illusion--a bandage over a gaping wound of profound loneliness. She stumbles backward, abandoning the broken neon glass on the anvil, fleeing the substation not as a triumphant apex predator of the roadhouse, but as a shattered, weeping ghost who has finally realized that all the cynical theory in the world cannot protect a woman from her own desperate need to be held.\n\nCatharsis Gale remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken siren standing behind a dirty bar, staring into a shattered mirror, desperately trying to turn off the lights so she never has to face the terrifying, beautiful vulnerability of her own beating heart.',
      },
    ],
  },
];
