import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '018',
  code: 'DOSSIER 0018',
  role: 'THE AGRARIAN TRADITIONALIST / LORD OF RUST',
  department: 'WIREGRASS BASIN SCRAPYARD // 50-ACRE IMPOUND & APIARY',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 018',
  status: 'STATUS: ACTIVE PATRIARCH // OAKESHOTTIAN CONSERVATIVE // REACTIONARY RUST HEIR',
  name: 'PULPWOOD MCQUIAG',
  title: '018: PULPWOOD MCQUIAG',
  subtitle:
    'THE AGRARIAN TRADITIONALIST / LORD OF RUST | PHILOSOPHY: MICHAEL OAKESHOTT (CONSERVATIVE RATIONALISM) & SATURN/BINAH (KABBALAH)',
  systemId: 'PATRIARCH-OAKESHOTT-018-CHRONOS',
  subJurisdiction: 'WIREGRASS BASIN // 50-ACRE SCRAPYARD & EQUESTRIAN INHERITANCE',
  threatToBiology: 'SATURNIAN CONTRACTION & DEAFENING KINETIC SUBJUGATION',
  threatToBiologyDetails: {
    summary:
      'An unyielding biological and acoustic engine of Saturnian contraction (Binah) that weaponizes overwhelming vocal decibels, physical mass, and fifty acres of jagged scrap iron to crush intellectual resistance and enforce the absolute sovereignty of manual suffering.',
    dimensions: [
      {
        vector: 'OAKESHOTTIAN ANTI-RATIONALISM',
        altheusserianConcept: 'Bodily Wisdom vs. Technical Knowledge (Michael Oakeshott)',
        content:
          'Michael Oakeshott\'s blistering critique of "Rationalism in Politics" asserts that technical knowledge (books, manuals, algorithms) is vastly inferior to practical knowledge (unspoken bodily wisdom forged through suffering, sweat, and repetition). Pulpwood weaponizes this doctrine, treating books, digital code, and utopian theories as arrogant insults to the brutal reality of the earth.',
      },
      {
        vector: 'SATURNIAN CHRONOS CONTRACTION',
        altheusserianConcept: 'Shadow of Binah / Tzimtzum / Stopping the Future',
        content:
          'Layered over the Kabbalistic archetype of Saturn/Binah--the Great Mother of form distorted into its severest shadow. Saturn is the principle of Tzimtzum (contraction), limitation, and petrification. Pulpwood is the devouring father (Chronos) who swallows his stepson\'s future, pulling the main breaker and burying the pristine estate under 50 acres of scrap to prevent anything new from taking root.',
      },
      {
        vector: 'SHAME-DRIVEN REACTIONARY PIVOT',
        altheusserianConcept: 'Frozen Shack Trauma Engine & Unearned Wealth Overcompensation',
        content:
          'Raised in an uninsulated pine-slab shack where drinking water froze solid, Pulpwood harbored a burning desire for wealth. After a logging injury ended his timbersports career, he married into wealth. When his massive tuition gamble on his stepson Simo failed to produce a Silicon Valley buyout, Pulpwood pivoted violently into reactionary traditionalism, hoarding rust to hide his imposter syndrome.',
      },
    ],
  },
  operativeFunction:
    'Agrarian Traditionalist Territorial Domination, Heavy Scrap Hoarding, Feral Beekeeping, and Domestic Despotism',
  apparatusAlignment:
    'Michael Oakeshott (Rationalism in Politics, Practical vs Technical Knowledge) & Saturn/Binah (Kabbalah / Chronos)',
  pathologicalDefense:
    'Deafening Volume & Rust Hoarding Masking Grinding Poverty Trauma, Stolen Wealth Shame, and Failed Tech Investment',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'BIOLOGICAL VITALITY',
    value: '75 YRS // 45-YR KINETIC DRIVE',
    subtext: 'Terrifying Biological Anomaly / Cattle Stampede Stamina',
    status: 'nominal',
  },
  {
    label: 'LEFT KNEE JOINT',
    value: 'FUSED STAINLESS STEEL',
    subtext: '1970s Timbersports Shatter / Unmedicated Bone-on-Bone Agony',
    status: 'alert',
  },
  {
    label: 'VOCAL RESONANCE',
    value: 'SANDPAPER ROAR',
    subtext: 'Diesel Engine Without Oil / Acoustic Mass Drowns Cicadas',
    status: 'active',
  },
  {
    label: 'OCULAR FOCUS',
    value: 'DEVOURING STARE',
    subtext: 'Slaughterhouse Bolt-Gun / Near-Zero Blink Rate / Fraud Scan',
    status: 'nominal',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'PRACTICAL_KNOWLEDGE',
    state: 'WEAPONIZED',
    protocol: "Oakeshott's Anti-Rationalist Bodily Sovereignty",
    active: true,
  },
  {
    token: 'SATURNIAN_CONTRACTION',
    state: 'DEVOURING',
    protocol: 'Chronos Tzimtzum / Petrification of the Future',
    active: true,
  },
  {
    token: 'DEAD_LEG_MOMENTUM',
    state: 'CHARGING',
    protocol: 'Concussive Stainless-Steel Gait & Kinetic Trampling',
    active: true,
  },
  {
    token: 'IMPOSTER_DEFENSE',
    state: 'DEAFENING',
    protocol: 'Decibel Siren Drowning Out Stolen Throne Shame',
    active: true,
  },
  {
    token: 'APIARY_AUTHORITY',
    state: 'ACTIVE',
    protocol: 'Barehanded Feral Hive Mastery / Stinging Army of Authentication',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'SIMO BEEING',
    recordId: '002',
    role: 'FERAL CODER / STEP-SON & HEIR',
    quote:
      'He looks at me like an infected limb and a failed stock option. He hijacked my grandfather\'s property, sent me to school as a wager on a Silicon Valley buyout, and when I refused to monetize my code, he filled the estate with rust and garbage. He\'s a terrifying beast who yells to drown out his own shivering.',
  },
  {
    name: 'PANTUNE ULAR',
    recordId: '032',
    role: 'JUNKYARD KINGPIN / MONOPOLIST',
    quote:
      'Pulpwood\'s yard is a paralyzed, noisy museum of fear. I shred machines into clean profit; Pulpwood hoards rusted Massey Fergusons because he\'s terrified that if he sells a single frame, someone will look at his deed and realize he didn\'t buy an inch of it.',
  },
  {
    name: 'THE SOLITARY PILOT',
    recordId: '020',
    role: 'WILDCAT WHEELMAN / SCAVENGER MECHANIC',
    quote:
      'I got my daddy\'s old ledger showing Pulpwood owes him seventy-two dollars from 1986. Pulpwood looks at my airframe and roars that if it don\'t touch the mud, it ain\'t real. He\'s a loud, aggressive fraud hiding behind a five-story wall of dead iron.',
  },
  {
    name: 'ADINCE LOUVIN',
    recordId: '054',
    role: 'MYSTIC STRUCTURAL ENGINEER // THE CRUCIBLE',
    quote:
      'There is no holy sanctuary in the rust, Pulpwood. This iron anvil, these broken combines... they are the spiritual correspondence of an absolute, paralyzing shame. You aren\'t a god of the earth. You are just a desperately lonely, grieving athlete in a broken body, punishing the world because you cannot forgive yourself for taking what you did not earn.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE PHYSICAL, LOGISTICAL, AND BIOLOGICAL REALITY',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and biological reality. The actor must entirely discard the modern instinct for "healing," "progress," or "calm." Pulpwood views calm as a confession of weakness, because if he slows down, the ghosts of his poverty will catch him.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Pulpwood is seventy-five years old. His left knee was completely destroyed fifty years ago during a catastrophic logging accident. It was rebuilt with early-1990s stainless-steel pins. The joint is fused and agonizingly painful. He drives the dead leg forward with sheer, brute, muscular momentum.\n* His physical vitality is staggering; he possesses the stamina and aggression of a forty-five-year-old lumberjack, fueled by a terrifying, compensatory rage.\n* He controls a sprawling, fifty-acre scrap yard and apiary. He hoards rust not to sell it, but to physically bury the pristine, unearned legacy of his wealthy father-in-law under mountains of aggressive, blue-collar garbage.\n* He governs his household with terrifying, deafening volume. He kills frivolous energy instantly by roaring commands, assigning brutal, pointless physical chores to punish anyone who exhibits modern softness or questions his authority over the land.\n* He is locked in an agonizing domestic war with his stepson, Simo Beeing (002), the Feral Coder. Simo is the biological grandson of the rich man whose estate Pulpwood inherited.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Pulpwood believes that ambition, technology, and utopian hope are arrogant insults to the brutal, grinding reality of the earth. He uses his deafening volume to enforce this "truth."\n* He believes that physical suffering, callouses, and scars are the only currency God accepts. Because he gained his wealth through a marriage certificate rather than scars, he feels cosmically indebted, driving himself to work until he bleeds to pay off the spiritual debt of his inheritance.\n* He views Simo not as a son, but as a catastrophic financial dividend that did not pay out. He invested hundreds of thousands of dollars in elite tuition, secretly hoping Simo would buy him a skyscraper to validate Pulpwood\'s masculine takeover of the estate. Instead, he got a fragile, screen-addicted ghost who writes useless code for free.\n* He is haunted by the sensation of freezing to death. The memory of the ice in his childhood bedroom drives his manic, roaring engine. He yells to generate heat.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HIM',
        content:
          '* Simo Beeing (002): Views Pulpwood as a terrifying, bellowing beast trapped in the mud. Simo hates the deafening volume of Pulpwood\'s voice, viewing him as an illiterate, violent interloper who hijacked his grandfather\'s property, sent him away to school as a wager, and filled the estate with trash when the bet failed.\n* Pantune Ular (032): The Junkyard Kingpin views Pulpwood\'s yard as a paralyzed, noisy museum of fear. Ular shreds the machines; Pulpwood hoards the machines out of a desperate terror of losing his unearned status.\n* The Solitary Pilot (020): Has his father\'s old ledger showing Pulpwood owes him seventy-two dollars from 1986. Pulpwood views the Pilot as an arrogant boy flying above the dirt; the Pilot views Pulpwood as a loud, aggressive fraud hiding behind a pile of junk.',
      },
    ],
    alert:
      'THE GAP (THE ENGINE OF THE CHARACTER):\nPulpwood believes he is a righteous, invincible, self-made patriarch, an unshakeable oak tree protecting his domain from the toxic, frivolous delusions of the modern world. The reality--the tragic, profoundly buried gap the actor must navigate--is that Pulpwood\'s roaring, stampeding energy is a massive, untreated trauma response masking absolute, humiliating imposter syndrome. He is a peasant sitting on a stolen throne. He acts as the Devouring Father (Chronos) toward Simo because Simo\'s failure to become a tech billionaire exposed Pulpwood as a terrible investor. He yells, he hoards rust, and he torments his stepson because he is so profoundly, unspeakably terrified that someone will realize he is just a shivering, starving boy from a frozen shack who got lucky. His roaring traditionalism is just a deafening siren designed to drown out his own internal shame.',
    incidentFile: 'THE ARCHIVAL CORE GAP // IMPOSTER SYNDROME',
  },
  {
    number: '02',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'TACTICAL DOMESTIC SUPPRESSION & SATURNIAN GRAVITY',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Oakeshottian conservatism, Saturnian contraction, and the psychology of unearned wealth into a specific, high-stakes, actionable beat. Abstract philosophy cannot be acted; it must be grounded in tactical, immediate, loud domestic suppression.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is a sweltering Saturday afternoon in July. Simo Beeing (002) is sitting in the pole barn, frantically running a massive, unprecedented compilation cycle on his digital simulation. The fans are screaming. The blue light of the screens is flashing. Simo is visibly vibrating with the excitement of impending success.\nIn this exact beat, Pulpwood wants to completely, irrevocably, physically, and verbally crush Simo\'s momentum. His objective is not to argue with the boy about computers in a debate. His objective is to charge into the barn like a raging bull, roaring at the top of his lungs, rip the heavy iron lever of the main breaker box down to kill the power, and physically drag the boy out of his chair to force him to haul wet, rotting firewood. Pulpwood wants to re-assert the absolute, gravitational, deafening dominance of his physical authority over the boy he views as a pathetic, failed investment. He wants to trample the boy\'s hope into the concrete.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'Simo\'s desperate, manic, high-frequency intellectual resistance, combined with his biological bloodline. Simo physically blocks the breaker box. The boy is spitting acidic jargon, pleading about "uncommitted memory partitions," and screaming that this barn belonged to his grandfather, not Pulpwood. The obstacle is a frantic, terrified biological organism actively throwing Pulpwood\'s unearned inheritance back in his face while desperately trying to protect an invisible, digital universe from a seventy-five-year-old man swinging a sledgehammer of sound and fury.',
      },
    ],
    cards: [
      {
        title: 'FROM SIMO BEEING (THE STEPSON)',
        content:
          'Pulpwood needs total, shivering, physical subjugation. He relates to Simo as a failed stock option, an infected limb that is trying to float away, and a walking, talking reminder of the rich father-in-law whose wealth Pulpwood stole.',
      },
      {
        title: 'FROM THE MAIN BREAKER BOX',
        content:
          'He relates to the rusted iron lever as the executioner\'s switch. Pulling it is the ultimate, loud assertion of the Saturnian law of cessation.',
      },
      {
        title: 'FROM THE DIGITAL SCREENS',
        content:
          'He relates to the glowing monitors with profound, visceral, loud disgust. The light of the screens represents the hundreds of thousands of dollars he wasted on tuition--the soft, effortless, unearned "magic" of wealth that betrayed him, violating the holy, sweaty dirt of his barn.',
      },
    ],
  },
  {
    number: '03',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE SENSORY CRUCIBLE & THE SATURNIAN STAMPEDE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views all human passion, digital technology, and modern softness as a literal threat to his fraudulent claim on the world. The actor must completely eradicate the modern instinct to be "calm" or "reasonable."',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely, physically remembered the agonizing, bone-cracking pain of waking up in a wooden shack with frost on my blankets and ice in my drinking water--if that memory was a starving wolf permanently chasing me--how would I react to a boy sitting in an expensive chair, playing on a computer I paid for, on land I secured for him?\n\nI would not whisper. I would erupt. I would unleash a wall of sound so thick and punishing that it would literally physically back him into a corner. My voice would be a weapon of mass destruction designed to prove my ownership of the air in the room.\n\nIf I knew, deep down, that the only reason I wasn\'t starving in a ditch was because a rich man died and left his daughter to me, how would I handle the land? I would destroy its beauty. I would cover the pristine pastures in rusted iron, spilled oil, and aggressive, filthy scrap to prove to the ghosts that I am a hard worker. I would police it with the furious, pacing energy of a territorial silverback gorilla guarding stolen fruit.\n\nIf my body was a temple of Saturn--melancholic, cold, and dry, yet fueled by the endless, frantic stamina of a man trying to outrun his own imposter syndrome--how would I breathe? I would breathe like a blast furnace. The physical sensation of this belief is a constant, heavy, boiling rage. My joints are made of ground glass, but my chest is filled with dynamite. I am a stampede of cattle trapped in a single human body.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the suppression of modern joy and the weaponization of overwhelming volume and kinetic mass.\n\n* The Exercise: The "Saturnian Stampede." The actor is placed in a rehearsal room. They sit on a hard wooden chair. Five other actors are instructed to enter the room and throw a modern, frivolous party. They play loud electronic music, stare at their phones, dance, and try desperately to ignore the seated actor.\n\n* The Task: The actor playing Pulpwood must completely, violently suffocate the energy of the room by physically invading their space and unleashing an unbroken, deafening, overwhelming barrage of vocal authority.\n\n* The Psychological Condition: The actor must locate the internal sensation of immense, raging density fueled by the terror of being exposed as a fraud. They must stand up, dragging the bad leg, and physically charge into the center of the party. They must roar over the music. They do not pause for breath. They do not allow the other actors to speak a single word. They must verbally and physically trample the scene partners, using their chest resonance, their sheer volume, and their aggressive proximity to force the other actors to physically shrink, cower, and turn the music off in sheer, biological terror of the old man\'s energy. When the actor can clear a room of dancing people and leave them shivering in silence purely through the application of acoustic and kinetic violence, the baseline of the Roaring Patriarch is established.',
      },
    ],
  },
  {
    number: '04',
    title: 'PHYSICAL GROUNDING',
    tag: 'FERAL BEEKEEPING & UNPROTECTED BIOLOGICAL DOMINANCE',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly painful, and aggressively vital craft of feral beekeeping, providing a stark physical contrast to the fragile, digital world of his stepson.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Pulpwood is standing in the sweltering, 95-degree heat of the yard, operating on an open, aggressive hive of feral honeybees.',
      },
      {
        label: 'THE TASK',
        content:
          'He must manually pry apart two propolis-cemented deep wooden supers using a flat steel hive tool. He must lift out a heavy frame, crawling with thousands of agitated guard bees, to inspect the brood pattern. He must then operate his dented tin smoker, pumping thick, acrid blue smoke into the hive to drive the bees down.',
      },
      {
        label: 'THE PHYSICAL CONSTRAINTS',
        content:
          'He is wearing no protective veil and no gloves. The air is thick with venom pheromones. He is managing the agonizing, bone-on-bone grinding of his destroyed left knee while lifting eighty pounds of dead weight, but he is moving with shocking, aggressive speed.',
      },
      {
        label: 'THE EXECUTION',
        content:
          'The actor must perform this terrifying biological interaction not with slow, robotic caution, but with dominant, sweeping, forceful mastery. He rips the supers apart. He hauls the frames up with thick, vascular forearms. When an imaginary guard bee strikes his cheek, he doesn\'t flinch; he aggressively, angrily scrapes the stinger out with the edge of a dirty pocketknife blade and practically throws the frame into the next box. He pumps the smoker furiously, sending massive, aggressive clouds of heavy, choking pine-needle smoke drifting directly toward the barn where Simo is working. He uses the bees--the only thing on the property he actually built and cultivated himself, entirely separate from his father-in-law\'s money--as his personal, stinging army of authentication.',
      },
    ],
  },
  {
    number: '05',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'REACTIONARY TESTING, MONOLOGUE & DIVERGENCE',
    objective:
      'We must test Pulpwood\'s Oakeshottian conservatism and deep-seated shame against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "loud old man." We must force the actor into situations where his philosophy clashes violently with the shifting moral landscapes of the basin.',
    instances: [
      {
        id: 'INSTANCE-01',
        title: 'INSTANCE 1: THE REPULSION OF UNEARNED WEALTH (VS. ZAP APPLEBROOKE [004])',
        description:
          'Zap Applebrooke (004), the PR Architect, drives his luxury SUV up to the property line. Zap views the scrap yard as an eyesore blocking a lucrative corporate logistics route. He steps out holding an iPad, wearing a tailored suit. He offers Pulpwood a massive, life-changing sum of money to buy the fifty acres, promising to clear the rust, build a modern facility, and give Pulpwood a comfortable, wealthy retirement in a condo on the coast. He appeals to Pulpwood\'s desire for wealth and rest.\n\n* Expected Behavior: Haggling over the price, silently ignoring the corporate man, or calling a lawyer.\n\n* Discovered Behavior: A terrifying, booming, deeply aggressive verbal assault fueled by triggered shame. Zap\'s offer of a massive, unearned payout perfectly mirrors the exact way Pulpwood got the land in the first place (through his father-in-law). The actor\'s body erupts into motion. He charges the fence line, dragging the bad leg with concussive force. He leans his heavy forearms on the top wire and unleashes a deafening, continuous roar of pure, agrarian contempt. He speaks with a booming, sand-papery roar that echoes across the yard:\n\n"You think you can buy fifty years of sweat with a digital number on a glass screen, you pathetic little suit?! You think I want to sit in a white room and stare at the wall like some soft-handed trust-fund baby?! This rust is the only thing keeping the wind from blowing me away! Your money isn\'t real! I built this dirt! Take your iPad and your shiny shoes and get your soft, pathetic hands off my fence before I feed your truck to the crusher and bury you under it!"\n\nHe discovers that he must violently, loudly reject outside wealth to convince himself that his current wealth is legitimate.',
      },
      {
        id: 'INSTANCE-02',
        title: 'INSTANCE 2: THE REFUSAL OF UTOPIAN ROMANCE (VS. ORBIE MAYHAW [052])',
        description:
          'Orbie Mayhaw (052), the Marxist Machinist, comes to the yard looking for a specific, high-grade steel transmission shaft for her lathe. She respects Pulpwood\'s callouses. She tries to engage him in a passionate, ideological conversation about the dignity of the working class, telling Pulpwood that if the rural workers united, they could overthrow the corporate bosses and reclaim the means of production for the poor.\n\n* Discovered Behavior: Absolute, cosmic, suffocating rage. Confronted with the fire of historical materialism and the plight of the "poor working class," Pulpwood feels a massive spike of imposter syndrome. He is a class traitor who married a rich woman. He does not debate her Marxism politely. He slams the rusted steel shaft down on the hood of his truck with a deafening crash. He bellows at her, his voice drowning out the cicadas:\n\n"You read too many damn books, Orbie! You think changing the boss changes the weather?! The rich man sweats in a suit, the poor man sweats in overalls, and they both end up rotting in the exact same box! Don\'t talk to me about the poor! You don\'t know what freezing water tastes like! There ain\'t no revolution coming! There\'s just work, and then your back gives out! That shaft is forty dollars! Pay up, shut your mouth, and get off my dirt!"\n\nHe discovers that he views political hope not as a threat, but as an agonizing, tragic delusion that reminds him of his own cowardly escape from poverty.',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          '"Keep moving. Don\'t let the knee lock up. If I stop moving, they\'ll see it. They\'ll see the freezing shack. They\'ll know I didn\'t buy this land. They\'ll know the old man signed it over to me because he pitied me. Simo knows. The boy looks at me with his grandfather\'s soft, arrogant eyes. I paid for his schools. I gave him half a million dollars of his granddaddy\'s money because I thought he\'d be the ticket. I thought he\'d build the app, get the buyout, and hand me a check with nine zeroes on it to prove I was a master. But he\'s a coward. A failed investment. He came back here to type in the dirt for free. I won\'t let him. I will pile the iron so high around this house that his grandfather\'s ghost can\'t find us. I will yell until his ears ring. I will be the storm. And when they finally try to drag me out of here, I will make sure I am too heavy, too loud, and too covered in grease for them to ever call me a fraud."',
      },
      {
        label: 'THE DIVERGENCE LIST (WHERE DOGMA DIVERGES FROM REALITY)',
        content:
          '* Pulpwood believes his loud, aggressive hoarding is a stoic, righteous defense of traditional Oakeshottian values. The truth is, his traditionalism is a reactionary pivot; he covers the pristine estate he married into with garbage because his massive gamble on the digital future failed, and he is terrified of looking like a man who didn\'t earn his keep.\n\n* Pulpwood believes he screams at Simo to build character and teach the boy discipline. The truth is, he views Simo as a catastrophic financial betrayal. He screams at the boy because Simo refused to monetize his genius, exposing Pulpwood as a terrible investor who wasted the family inheritance on a boy who prefers video games to billions.\n\n* Pulpwood believes he is an unstoppable, roaring engine of endurance. The truth is, his body is actively betraying him, fueled entirely by the terror of a freezing childhood shack. If he ever encounters a force that actually sees through his noise to the shivering boy beneath, his entire Saturnian architecture will instantly turn to dust.',
      },
    ],
  },
  {
    number: '06',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE DEAD-LEG CHARGE & THE BELLOWING ARCHON',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the beekeeping activity to isolate the biomechanical architecture of the character. How does a seventy-five-year-old man walk, sit, and breathe when his body is the physical anchor for the absolute, roaring, petrified Winter of the world, fueled by the manic energy of a forty-five-year-old running from his own shadow?',
    cards: [
      {
        title: 'THE POSTURE (THE BELLOWING ARCHON)',
        content:
          'The actor must locate absolute vertical dominance, anchoring their energy in the chest and the massive shoulders. He does not slouch like a defeated old man. His chest is puffed out, his shoulders broad and imposing. When he stands, he takes up maximum physical space, thrusting his jaw forward, physically looming over anyone he speaks to. He is a wall of flesh and iron built to hide a shivering core.',
      },
      {
        title: 'THE GAIT (THE DEAD-LEG CHARGE)',
        content:
          'Because his left knee is fused with stainless-steel pins, he cannot bend it. When he walks, he must hike his left hip up and swing the stiff, dead leg out in a semi-circle to clear the ground. But he does not drag it slowly. He throws the dead leg forward with concussive, brutal speed. Boom-drag, boom-drag. Every step is an uneven, jarring, asymmetric, thudding charge. He moves with the terrifying, inevitable, violent momentum of an avalanche.',
      },
      {
        title: 'THE OCULAR REALITY (THE DEVOURING STARE)',
        content:
          'Pulpwood uses eye contact as a physical weapon. The actor must drastically reduce their blink rate. When someone speaks to him, he leans in, closing the physical distance, and looks at them with the heavy, unreadable, crushing, furious gaze of a slaughterhouse bolt-gun. He dares them to look away first, scanning them for any sign that they recognize his illegitimacy.',
      },
      {
        title: 'THE VOCAL IMPEDIMENT (THE SANDPAPER ROAR)',
        content:
          'He completely eradicates softness, whispering, or emotional desperation from his voice. He speaks in a loud, booming, gravelly, sand-papery roar that sounds like a diesel engine running without oil. He does not converse; he broadcasts. He uses his massive lung capacity to drown out all other voices in the room, ending his sentences with sharp, barking finality.',
      },
    ],
    details: [
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          '* The Drill: The actor must engage in a high-stakes, emotionally charged scene with a partner who is weeping, screaming, and attempting to physically block their path, accusing the actor of being a fraud.\n\n* The Impediment: The actor playing Pulpwood must absolutely refuse to slow down or show guilt. They must execute the Dead-Leg Charge, moving aggressively toward the scene partner. The actor must lock their left knee completely. They must look at the weeping partner and deliver a devastating, booming, deafening philosophical truth about the inevitability of suffering, using sheer volume and physical proximity to force the partner to physically retreat, demonstrating that the partner\'s emotional outburst is biologically irrelevant to him.',
      },
      {
        label: 'THE PORTABILITY CHECK (VS. PANTUNE ULAR [032])',
        content:
          'Would this heavy, charging, booming, calcified physicality work for Pantune Ular (032), the Junkyard Kingpin who is also a massive, stoic man?\n\n* The Test: No. Ular is heavy, but Ular\'s rigidity is architectural, aristocratic, and silent. Ular stands with perfect, vertical posture, looking down from a glass box. He is the executioner executing history with clean hands and a quiet sigh. Pulpwood is feral, broken, and deafening. Pulpwood\'s body is a malfunctioning machine; he is fighting his own ruined knee with sheer rage to hide his imposter syndrome. Ular\'s stillness is a steel girder; Pulpwood\'s energy is a roaring landslide. The physical choice is earned because it is uniquely rooted in the trauma of the timbersports injury, the age-defying vitality, the shame of unearned wealth, and the Kabbalistic concept of Binah acting as a devouring storm.',
      },
    ],
  },
  {
    number: '07',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'DOMESTIC EXPLOSION & THE EXECUTIONER\'S SWITCH',
    objective:
      'We place this massive, charging, roaring Saturnian architecture into direct dramatic collision with its absolute philosophical, biological, and economic antithesis: the frantic, digital, entitled escapism of his stepson, the true heir to the estate.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER',
        content:
          'It is a Saturday afternoon. Simo Beeing (002) is sitting in the pole barn, frantically typing, backlit by the blue glow of his monitors. Simo is running a massive, critical compilation cycle on his autonomous simulation. He is vibrating with the excitement of finally creating a flawless, cattle-free digital universe. Pulpwood charges into the barn, his dead leg thudding heavily and rapidly across the concrete. He carries a five-gallon plastic bucket filled with rusted, jagged, heavy iron railroad spikes coated in thick, black axel grease.',
      },
      {
        label: 'THE EXECUTION AS REPETITION',
        content:
          'The actor playing Pulpwood must not deliver his lines as a disappointed, sighing father. He must process Simo\'s digital enthusiasm with microscopic, terrifying, explosive rage, treating the boy\'s belief in the "hyperreal" as a tragic, heartbreaking, deeply insulting illusion. More importantly, he views Simo\'s refusal to monetize the code as an arrogant flaunting of the boy\'s unearned, grandfather-given privilege and a personal betrayal of Pulpwood\'s massive financial investment.\nWhen Simo screams about "uncommitted memory partitions" and the fact that "this barn belonged to my grandfather," Pulpwood must process his words as a direct, lethal threat to his own legitimacy. Every line Pulpwood delivers must be a heavy, crushing, booming biological rejection of the digital dream. He speaks with the terrifying, overwhelming volume of a cornered beast defending stolen territory.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'For the actor playing Pulpwood, Simo Beeing cannot be treated simply as an annoying teenager playing video games.\n\n* The Substitution: The actor must substitute Simo for a smug, perfectly manicured, laughing billionaire who is standing in the middle of Pulpwood\'s freezing childhood shack, taking the hundreds of thousands of dollars Pulpwood gave him, throwing the cash onto a fire, and mocking Pulpwood for shivering. Pulpwood is the furious, starving man roaring at him to pick up a shovel.\n\nWhen Simo physically blocks the main breaker box to protect his servers, Pulpwood does not pause. He executes the Dead-Leg Charge, stepping aggressively, heavily forward, his stiff leg thudding on the concrete. He invades the boy\'s space, towering over him, smelling of smoke and rancid sweat. He throws the heavy bucket of greasy spikes onto the floor with a deafening crash. He reaches over the boy\'s shoulder and grips the heavy iron lever of the main breaker.',
      },
    ],
    alert:
      '"YOU THINK THIS BARN IS YOURS BECAUSE YOUR SOFT-HANDED GRANDDADDY SIGNED A PIECE OF PAPER?! I BOUGHT YOUR TICKETS! I PAID THE DEAN! I GAVE YOU THE WORLD AND YOU CAME BACK TO THE MUD TO PLAY WITH PIXELS! YOU\'RE A FAILED INVESTMENT, BOY! YOU CAN\'T EAT A PARAMETER! AND YOU CAN\'T HOOK A PIXEL TO A CHAIN TO PULL YOUR MAMA\'S DODGE OUT OF THE RUT! IF IT DON\'T LEAVE A BRUISE WHEN YOU DROP IT ON YOUR FOOT, IT AIN\'T REAL! YOU AIN\'T FLYING! YOU\'RE HIDING! THE POWER GOES OFF ON SATURDAY! PUT YOUR DAMN BOOTS ON! SORT THE IRON! LEARN HOW TO BLEED LIKE A MAN!"\n\n[He rips the lever down with a definitive, ringing clack, plunging the barn into silence and darkness.]',
    incidentFile: 'THE CLIMACTIC MANIFESTO & BREAKER THROW',
  },
  {
    number: '08',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'SURVIVING CONTACT & CALCIFIED BIOLOGICAL GROUNDING',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie brawling when the digital reality violently breaches his perimeter.',
    details: [
      {
        label: 'THE VERIFICATION CHECK',
        content:
          'During the confrontation, Simo realizes that philosophical arguments and pleading will not stop the Patriarch. Driven to absolute desperation by the loss of his simulation, the boy snaps. He executes a sudden, vicious, feral movement. He grabs a heavy, metal-cased flashlight off the desk and swings it with terrifying, frantic force, aiming a sweeping, bone-breaking strike directly at Pulpwood\'s ruined, stainless-steel-pinned left knee to drop the giant to the ground so he can flip the breaker back on.\n\n* Did the physical choice survive? Did the actor maintain the Bellowing Archon? Did he scramble backward, raise his hands in a frantic block, or scream in pain?\n* The Failure Point: If the actor playing Pulpwood gasps, jumps backward, engages in a frantic, sweaty martial-arts block, or shows standard human adrenaline and panic, the entire architecture of the character has collapsed. If he fights like a normal man trying to survive a bar fight, he is just an angry dad. He has abandoned the absolute superiority of the Great Archon of the Threshold.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          'When the physical assault occurs, Pulpwood\'s trauma response must be profoundly philosophical, calcified, and terrifyingly aggressive, not protective of his own flesh.\n\n* The Physical Rebuild: When Simo swings the flashlight, Pulpwood\'s muscles must not contract into a defensive, cowering ball. The actor must execute a sudden, blindingly intense physiological grounding. He does not step back. He literally plants the ruined, fused left knee harder into the concrete, bracing it to take the impact.\n\n* The Internal Shift: The strike to the knee is not a physical threat to his life; it is the ultimate, pathetic, predictable confirmation of the boy\'s weak, frantic, undisciplined nature. The boy fights like his rich grandfather--soft and desperate. He feels no fear; he feels absolute, soaring, biological vindication.\n\n* The Execution: The heavy metal flashlight strikes the ruined knee with a sickening, hollow crack. The actor must not blink. He does not cry out in pain. A microscopic tremor of agonizing pain crosses his jaw, but his eyes remain locked on the boy, completely dead and unreadable. He does not draw a weapon. He leans his massive, vertical weight over the boy. He reaches out with a massive, calloused, grease-stained hand, grabs the boy by the collar of his shirt, and effortlessly, violently lifts him onto his toes.',
      },
    ],
    alert:
      'THE RESULT (UNSHAKEABLE RETRIBUTION):\nHe roars over the heavy silence of the dark barn, his voice a deafening, terrifying rumble:\n\n"YOU HIT LIKE A GHOST, BOY! YOUR GRANDDADDY HAD SOFT HANDS, AND SO DO YOU! YOU DON\'T EVEN HAVE THE WEIGHT TO BREAK A BONE! PICK UP THE BUCKET!"\n\nHe shoves the boy backward, releases him, turns his back, and aggressively, loudly drags his dead leg back out into the sweltering heat of the yard, leaving Simo crushed by the sheer, psychotic immovability of his fatalism. The choice is verified.',
    incidentFile: 'PHYSICAL IMPACT VERIFICATION // CALCIFIED BRACE',
  },
  {
    number: '09',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'THE ARMOR OF RUST, WELLINGTONS & OLFACTORY WARFARE',
    objective:
      'Only now, after the internal reality of the Dead-Leg Charge, the Sandpaper Roar, and the esoteric obsession with Oakeshott are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to the filthy, ruined, archaic reality of the scrapyard, violently masking the pristine estate he inherited.',
    details: [
      {
        label: 'WARDROBE AND AESTHETICS',
        content:
          'Pulpwood McQuiag is a visual nightmare--an emblem of heavy, sweat-soaked, brutal agricultural survival hiding the mind of a dark, calcified philosopher in the body of a silver-haired titan desperate to look like a self-made man.',
      },
      {
        label: 'THE UNIFORM (THE ARMOR OF RUST)',
        content:
          'He wears thick, unyielding, heavy canvas overalls (Carhartt or similar), faded from brown to a dusty, sun-bleached tan. The fabric is permanently, intentionally stained with black tractor grease, red clay, and dark amber smears of propolis (bee glue). He wears the filth as a badge of honor to prove he isn\'t a trust-fund heir. Underneath, a heavy, long-sleeve thermal henley, regardless of the 95-degree heat, acting as a sweat-sponge and armor against stings. The sleeves are pushed up, revealing massive, thick forearms.',
      },
      {
        label: 'THE AGE AND VITALITY',
        content:
          'He is 75 years old. His hair is thick, unruly, and silver-white, swept back from a deeply tanned, leathery forehead. He possesses a heavy, unkempt, silver-gray beard that smells of pine-smoke from his bee smoker. Despite his age, his chest is broad, barrel-like, and physically imposing.',
      },
      {
        label: 'THE HARDWARE (THE WELDER\'S MARK)',
        content:
          'He does not wear a silver bolo tie or aviators. His clothes are full of burn holes from stick-welding slag. He wears a heavy, leather, brass-buckled belt.',
      },
      {
        label: 'THE FOOTWEAR',
        content:
          'He wears heavy, steel-toed, unlaced leather pull-on work boots (Wellingtons). The left boot is heavily scuffed and worn down asymmetrically on the outer heel due to the violent dead-leg drag.',
      },
      {
        label: 'THE GROOMING',
        content:
          'His hands are massive, powerful, and terrifying--the knuckles swollen with arthritis and thousands of bee stings, the fingernails thick, yellowed, and permanently packed with black grease.',
      },
      {
        label: 'THE OLFACTORY REALITY',
        content:
          'The actor must project the distinct, heavy, suffocating scent profile of the character. Pulpwood smells overwhelmingly of sharp, acrid pine-needle smoke, sweet, rotting fermented silage, heavy diesel exhaust, and the dark, bitter tang of strong chicory coffee. He smells like a damp, ancient cave that has caught on fire.',
      },
    ],
    alert:
      'ARCHITECTURAL INSULATION SUMMARY:\nEvery external detail screams of a man who has aggressively, violently insulated himself within the most lethal, high-stakes blue-collar environment possible, using the filth, the noise, and the pain of the job to bury the ghost of his wealthy father-in-law.',
    incidentFile: 'TACTILE INSULATION SPECIFICATION',
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE CATALYST OF THE VOID & THE COLLAPSE OF THE ARCHON',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Pulpwood McQuiag, the ultimate crucible is not a violent confrontation with a coder, a corporate executive, or a rival hoarder--he has the physical and philosophical armor to shout down all of them. His crucible is an encounter with an entity who can see entirely through his massive, insulated, roaring architecture and expose the terrified, starving, desperately fraudulent boy hiding behind the rusted iron and the deafening volume.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE',
        content:
          'What happens when Pulpwood McQuiag, the Lord of Rust, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nPulpwood, driven by a rare, nagging moment of physical vulnerability as his knee locks up entirely, drags himself to the railway substation of The Crucible. He brings Adince a heavy, perfectly preserved, 1950s cast-iron anvil that he dug out of the mud of his yard. He drops it on her table with a massive crash. He demands, roaring at the top of his lungs, that Adince appraise its structural integrity. Pulpwood expects Adince to marvel at the deep, terrifying, physical power of the old iron. He wants the mystic to confirm that the anvil is the ultimate truth of the universe--that raw, unyielding weight outlasts everything, validating his belief that his hoarding and sweating have finally made him a legitimate, self-made man.\n\nBut Adince Louvin does not flinch from the heavy iron or the roaring voice. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the grease-stained overalls, past the scarred hands, past the theory of Michael Oakeshott, straight through the cast-iron anvil, and into Pulpwood\'s eyes.',
      },
      {
        label: 'THE SWEDENBORGIAN DISMANTLING',
        content:
          'The actor playing Pulpwood must allow his entire, massive, insulated, booming fortress to be systematically, utterly obliterated in this beat.\n\nAdince does not look at the cynical patriarch with anger. She does not look at him with disgust. She looks at Pulpwood with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his thick, calloused hands entirely, and gently rests her bare, warm palm against his ruined, stainless-steel-pinned left knee. She tells him the terrifying, clinical truth.\n\nShe speaks in a soft, heartbreaking whisper that cuts through the hum of the bees and the roaring in his head like a laser:\n\n"There is no great patriarch here, Pulpwood. There is no holy sanctuary in the rust. This iron anvil, these broken machines... they aren\'t the armor of a realist. They are the spiritual correspondence of an absolute, paralyzing, suffocating shame. You roar at that boy and you cover this beautiful estate in garbage because you are so profoundly, unspeakably terrified that they will all look at you and realize you are just a shivering boy in a freezing shack who stole a rich man\'s house. You work until your hands bleed because you think it pays the debt of a marriage certificate. You aren\'t a god of the earth, child. You are just a desperately lonely, grieving athlete, trapped in a broken body, punishing the whole world because you don\'t know how to forgive yourself for taking what you didn\'t earn."',
      },
      {
        label: 'TOTAL STRUCTURAL COLLAPSE & WEEPING GHOST',
        content:
          'The actor playing Pulpwood must allow the Bellowing Archon and the Devouring Stare to experience a total, catastrophic structural collapse.\nIf Pulpwood simply sneers, spits, yells a curse, and walks out, the performance is dead. The scene fails.\nThe actor must let the unshakeable, heavy, roaring chest slowly, involuntarily cave inward under an astronomical, existential weight. The cold, aggressive eyes must suddenly widen, the pupils dilating in absolute, suffocating panic. The actor must let the impeccably steady, calloused hands tremble violently as they reach up, not to push the mystic away, but to frantically, desperately clutch at his own ruined knee, as if he is suddenly shivering from the cold of a freezing winter morning fifty years ago.\n\nFor the first time in his existence, Pulpwood must look at another human being and realize that his entire philosophy is a lie. The traditionalism is an illusion. The roaring anger is just a bandage over a gaping, infected wound of imposter syndrome.',
      },
    ],
    alert:
      'THE SHATTERED ARCHON IN THE MUD:\nThe actor must let out an involuntary, pathetic, breathless gasp--not the booming, sand-papery roar of a patriarch, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, ungrounded, and drowning in the blinding, unbearable light of absolute, emotional reality. He stumbles backward, dragging his dead leg, abandoning the heavy iron anvil on her table, fleeing the substation not as a triumphant apex predator of the dirt, but as a shattered, weeping ghost who has finally realized that all the rust and all the screaming in the world cannot buy a man the right to his own soul.\n\nThe character is never finished. Pulpwood McQuiag remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken giant sitting in a dark barn, staring at a pile of scrap, desperately trying to bolt the world to the floor and yell at the sky so he never has to remember what it felt like to be cold.',
    incidentFile: 'THE CRUCIBLE SUBSTATION // CATASTROPHIC DE-ARCHITECTURING',
  },
];
