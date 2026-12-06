import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '033',
  code: 'DOSSIER 0033',
  role: 'THE INDEPENDENT BIG-RIG KNIGHT / HIGHWAY RUNNER',
  department: 'WIREGRASS BASIN SLOUGH LOGISTICS & AUTONOMOUS CONVOY NETWORK (CHANNEL 4 CB FLEET)',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 033',
  status: 'STATUS: ACTIVE // THE ELEPHANT & THE RIDER // HIVE-SWITCH OPERATIONAL',
  name: 'JOHNNY WALKMAN',
  title: '033: JOHNNY WALKMAN',
  subtitle:
    'THE INDEPENDENT BIG-RIG KNIGHT / HIGHWAY RUNNER | PHILOSOPHY: JONATHAN HAIDT (MORAL PSYCHOLOGY)',
  systemId: 'LOG-RIG-033-WALKMAN',
  subJurisdiction: 'WIREGRASS BASIN // SECTOR HIGHWAY SLOUGHS (CHANNEL 4 CB)',
  threatToBiology: 'RADICAL WEAPONIZED ALTRUISM & EGO DISSOLUTION',
  threatToBiologyDetails: {
    summary:
      'Johnny Walkman possesses zero psychological immune system. He does not attack; his danger is an invasive, terrifyingly perceptive superpower: radical, uncompromising goodness. By bypassing the conscious Rider and connecting directly to the subconscious Elephant, Johnny forces hardened killers, nihilist smugglers, and corporate oligarchs to confront their own repressed moral matrices, disarming hostility and dissolving individual boundaries into the highway hive.',
    dimensions: [
      {
        vector: 'INTUITIONS FIRST, STRATEGIC REASONING SECOND (THE ELEPHANT & THE RIDER)',
        altheusserianConcept: "Haidt's Dual-Process Moral Psychology (2012)",
        content:
          'In Jonathan Haidt\'s The Righteous Mind, human judgment is not driven by rational deduction. The human mind is a massive, emotional, intuitive 40-ton Elephant that lumbers wherever it wants. Conscious reasoning is merely the Rider--a tiny, frantic PR agent sitting on top, desperately inventing post-hoc logical justifications for whatever the Elephant has already decided to do. Johnny views his swaying big-rig as the Elephant and his voice over the CB radio as the Rider, rationalizing erratic highway lurches with complex philosophical sermons.',
      },
      {
        vector: 'THE SIX MORAL FOUNDATIONS AS VEHICULAR AXLES',
        altheusserianConcept: 'Moral Foundations Theory (Care, Fairness, Loyalty, Authority, Sanctity, Liberty)',
        content:
          'Johnny believes the six moral foundations (Care/Harm, Fairness/Cheating, Loyalty/Betrayal, Authority/Subversion, Sanctity/Degradation, Liberty/Oppression) are the literal axles keeping human civilization from crashing into the swamp ditch. The basin collapses because inhabitants over-index on runaway Liberty while completely starving the binding axles of Loyalty to community, Authority of tradition, and Sanctity of life.',
      },
      {
        vector: 'THE HIVE SWITCH & VOLUNTARY EGO-DEATH',
        altheusserianConcept: '90% Chimp, 10% Bee (The Collective Super-Organism)',
        content:
          'Human beings are 90% individualistic competitors (chimp) and 10% cooperative hive creatures (bee). Under synchronized conditions--the hum of highway tires, the shared rhythm of the convoy, or intense moral elevation--Johnny flips the "Hive Switch," shedding individual ego to become a single cell in the bloodstream of the basin. This radical empathy is an invasive weapon that disarms killers, while risking Johnny\'s own total psychological dissolution.',
      },
    ],
  },
  operativeFunction:
    'Autonomous Slough Logistics, Wide-Band CB Moral Diagnostics, and Collective Convoy Synchronization',
  apparatusAlignment:
    'Moral Foundations Theory / Intuitionist Moral Psychology (Jonathan Haidt, The Righteous Mind)',
  pathologicalDefense:
    'Non-Stop Rider CB Chatter & Hive Merging Masking Paralyzing Terrified Identity Void',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'RESTING PULSE',
    value: '88 - 110 BPM',
    subtext: 'Elevated Empathetic Resonance / Hive-Switch Ready',
    status: 'active',
  },
  {
    label: 'OCULAR STARE',
    value: 'EMPATHETIC LOCK',
    subtext: 'Liquid Gaze / Zero Aversion to Micro-Expressions',
    status: 'nominal',
  },
  {
    label: 'STARTLE REFLEX',
    value: 'DISSOLVED (HIVE RELAXATION)',
    subtext: 'Physical relaxation & forward lean under weapon lock',
    status: 'nominal',
  },
  {
    label: 'VOCAL INFLECTION',
    value: 'FOLKSY HYPERSPEED (RADIO DJ)',
    subtext: 'Rapid-fire academic Haidt terminology via CB mic',
    status: 'active',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'ELEPHANT_MOMENTUM',
    state: 'SWAYING',
    protocol: 'Intuitive Emotional Dominance (Haidt)',
    active: true,
  },
  {
    token: 'RIDER_CHATTER',
    state: 'HYPERSPEED',
    protocol: 'Post-Hoc Rationalization via CB Radio',
    active: true,
  },
  {
    token: 'HIVE_SWITCH',
    state: 'SYNCHRONIZED',
    protocol: '10% Bee / Collective Super-Organism',
    active: true,
  },
  {
    token: 'SIX_AXLE_DIAGNOSTIC',
    state: 'ACTIVE',
    protocol: 'Care, Fairness, Loyalty, Authority, Sanctity, Liberty',
    active: true,
  },
  {
    token: 'DISGUST_SENSITIVITY',
    state: 'HYPER-REACTIVE',
    protocol: 'Full-Body Gag Reflex / Sanctity Safeguard',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'THE PILOT',
    recordId: '020',
    role: 'POSTMODERN NIHILIST SMUGGLER',
    quote:
      'He listens to my voice over the static and tells me he pities how cold it gets out in the void. He doesn\'t curse me or argue my route. He just lowers his voice on Channel 4 and offers me genuine, sickening warmth. A man who shoots at you is predictable; a trucker who weaponizes forgiveness will break your mind.',
  },
  {
    name: 'BILLY FAE BOOTH',
    recordId: '031',
    role: 'HIGH TORY COURTHOUSE FIXER',
    quote:
      'I threw three injunctions and five administrative warrants at his rig to lock his logistics line down. He walked right past my bailiffs, tapped on my bulletproof glass, and told me he understood that my "Authority" axle was just trying to stop the sky from falling. That big idiot\'s warm, understanding smile gave me night terrors for a month.',
  },
  {
    name: 'ORBIE MAYHAW',
    recordId: '052',
    role: 'EUCLIDEAN OPTOMETRIST',
    quote:
      'The man is an optical disaster. I construct lenses for absolute geometric clarity, and Johnny demands "the blur of the hive." He treats a blown transmission like an ethical parable and refuses to see the difference between a predator and a victim. His empathy is a catastrophic focal distortion.',
  },
  {
    name: 'PROMETHEUS POSTMODERN DAUGHTRY',
    recordId: '023',
    role: 'CORPORATE LOGISTICS LEVIATHAN',
    quote:
      'He jackknifed a forty-ton rig across my automated high-speed logistics artery. When my contractors aimed assault rifles at his chest, he didn\'t run--he smiled, walked directly into the lasers, and told my security team they were working sixty hours a week for a man who didn\'t know their names. Half my squad dropped their weapons.',
  },
  {
    name: 'ADINCE LOUVIN',
    recordId: '054',
    role: 'MYSTIC STRUCTURAL ENGINEER / THE CRUCIBLE',
    quote:
      'There is no hive here, Johnny. There is no moral axle. This radio, this broken gear... it isn\'t the soundtrack of a community. It is the spiritual correspondence of absolute, paralyzing terror. You pour your heart out into the radio because if you stop, you will realize that underneath all that empathy, you have absolutely no idea who Johnny Walkman is.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '01',
    title: 'GIVEN CIRCUMSTANCES',
    tag: 'THE SINCERE KNIGHT & THE THREE PRINCIPLES',
    objective:
      'The first phase requires a rigorous cataloging of the character\'s physical, logistical, and neurological reality. The actor must completely discard the modern instinct for cynical detachment, irony, or cool isolation. Johnny Walkman does not possess a single ounce of irony. He is fiercely, aggressively sincere.',
    details: [
      {
        label: 'OBJECTIVE FACTS',
        content:
          '* Johnny operates a massive, independently owned, highly customized semi-truck. The rig is his home, his fortress, and his physical manifestation of the "Elephant." The suspension is worn; the truck sways, lists, and lurches unpredictably, driven by the volatile physics of the swamp roads.\n* He is constantly broadcasting on a wide-band CB radio, maintaining a running, public dialogue with the unseen network of drivers, smugglers, and outcasts traveling the basin.\n* He is a prolific streamer. He mounts cameras on his dashboard and occasionally pulls his massive rig to a grinding halt on the side of a dangerous highway simply to photograph a pristine patch of Spanish moss or a rare heron, seeking the psychological state of "Elevation" (the feeling of awe that triggers the Sanctity foundation).\n* He actively approaches strangers, warlords, and criminals at truck stops, asking them incredibly invasive, deeply serious, probing questions about their personal beliefs, totally devoid of judgment, seeking only to map their moral framework.\n* His most frequently experienced visceral emotion is disgust. When he encounters degradation, biological rot, or the breakdown of community trust, his body reacts with intense, biological nausea.',
      },
      {
        label: 'WHAT THE CHARACTER BELIEVES (THE INTERNAL REALITY)',
        content:
          '* Johnny believes that the six moral foundations (Care, Fairness, Loyalty, Authority, Sanctity, Liberty) are the literal axles that keep human civilization from crashing into the ditch.\n* He believes that the basin is collapsing because its inhabitants are "over-indexing" on Liberty (runaway individualism, selfishness) while entirely neglecting the "binding" axles of Loyalty to the community, Authority of tradition, and Sanctity of the natural world.\n* He believes that nobody is the villain of their own story. He believes that if you listen closely enough, you can find the moral foundation that every monster is desperately trying to protect.\n* He believes in the "Hive Switch." He actively seeks moments of synchronization with the highway--the hum of the tires, the shared rhythm of the convoy--where his individual ego dissolves and he becomes a single cell in the bloodstream of the basin.',
      },
      {
        label: 'WHAT OTHERS SAY ABOUT HIM',
        content:
          '* The Pilot (020): The postmodern nihilist smuggler is deeply unsettled by Johnny. The Pilot claims to be tethered to the void, but Johnny listens to The Pilot\'s voice on the radio, steps outside his own moral matrix, and offers The Pilot genuine, heartbreaking pity for his freezing loneliness. The Pilot cannot comprehend a man who weaponizes empathy.\n* Billy Fae Booth (031): The High Tory Courthouse Fixer views Johnny as a nuisance. When she tries to crush his logistics routes with bureaucratic fines, Johnny looks through her bulletproof glass and accurately diagnoses her desperate over-reliance on "Authority" to keep her world from falling apart. His warm, understanding smile terrifies her more than an assassin\'s bullet.\n* Orbie Mayhaw (052): The Euclidean Optometrist demands absolute, individual clarity. Johnny\'s insistence on "the blur of the hive" and the messy, emotional intuition of the Elephant deeply frustrates Orbie, who views Johnny\'s empathy as a dangerous optical distortion.',
      },
      {
        label: 'THE GAP (THE ENGINE OF THE CHARACTER)',
        content:
          'Johnny believes he is a healthy, happy, socially connected Knight of the Highway, serving as the moral glue of a broken world. The reality--the tragic, profoundly buried gap the actor must navigate--is that Johnny\'s empathy is so hyper-active, so absolute, and so overwhelming that he is in constant danger of losing his own identity. When he steps into the moral matrix of a killer, he feels the killer\'s justifications so deeply that he forgets who he is. His obsessive, non-stop chatter on the CB radio--the voice of the Rider--is a frantic, desperate coping mechanism. He talks non-stop because if the radio goes silent, the massive, chaotic, emotional weight of the Elephant (the collective suffering of the basin) will crush him. He seeks the "Hive Switch" because the burden of being an individual in a world this painful is simply too much for him to bear.',
      },
    ],
  },
  {
    number: '02',
    title: 'WANT, OBSTACLE, RELATIONSHIP',
    tag: 'FLIPPING THE HIVE SWITCH AT 3:00 AM',
    objective:
      'We must translate the esoteric, macro-scale philosophy of moral psychology into a specific, high-stakes, actionable beat. Abstract empathy cannot be acted; it must be grounded in tactical, immediate, interpersonal connection against severe resistance.',
    details: [
      {
        label: 'THE SPECIFIC WANT (THE OBJECTIVE)',
        content:
          'It is 3:00 AM on a desolate, rain-swept stretch of highway in the deep basin. Johnny\'s rig has been blockaded by a group of heavily armed, terrified, hyper-violent teenage orphans who have formed a feral highway-robbery gang. They have automatic weapons pointed at his windshield, demanding his cargo and his fuel.\nIn this exact beat, Johnny wants to open the door of his cab, step down into the rain unarmed, and successfully flip their "Hive Switch." His objective is not to fight them, nor is it to surrender his cargo. His objective is to actively locate their specific, twisted moral foundations--their desperate need for "Loyalty" and "Care" in a broken world--and use his profound, supernatural empathy to merge with their pack. He wants to talk them down by validating their trauma, transforming them from hostile predators into fellow members of his highway super-organism.',
      },
      {
        label: 'THE CONCRETE OBSTACLE',
        content:
          'The feral teenagers\' absolute, hardened, traumatic isolation. They have survived the basin by adhering to a brutal, Hobbesian state of nature. They view kindness as a trap. When Johnny steps out of the truck, they scream at him, fire warning shots at his feet, and aggressively attempt to maintain their hostile perimeter. The obstacle is a group of human beings whose moral foundations have been so deeply corrupted by betrayal that their "Care" axle has completely rusted shut.',
      },
      {
        label: 'RELATIONSHIP MAPPING',
        content:
          '* From the Feral Orphans: Johnny needs their psychological surrender to the collective. He needs their trigger fingers to relax. He relates to them not as criminals or threats, but as a herd of starving, abused animals who have forgotten how to sing in harmony.\n* From the Swaying Truck (The Elephant): He relates to his idling, rumbling big-rig as his massive, heavy, emotional body. He needs the physical warmth and vibration of the diesel engine to act as the grounding anchor for his own heart.\n* From the CB Radio Mic (The Rider): He relates to the radio mic clipped to his shoulder as his only tether to rationality. It is his translator, the instrument he uses to spin the raw emotion of the swamp into understandable human language.',
      },
    ],
  },
  {
    number: '03',
    title: 'PERSONALIZING THE CIRCUMSTANCES',
    tag: 'THE NERVOUS SYSTEM TUNING FORK & CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, overwhelming, and exhausting reality of a human being who lacks a psychological immune system. The actor must completely eradicate the modern instinct for emotional boundaries.',
    details: [
      {
        label: 'THE "MAGIC IF"',
        content:
          'If I genuinely, physically possessed a nervous system that acted as an emotional sponge--if every time I looked at a furious, violent person, I didn\'t feel fear, but instead felt a literal, crushing wave of their own childhood trauma hitting my chest--how would I stand in a room?\nI would not be able to put up my fists to fight. My body would involuntarily lean toward the pain, drawn to it by a gravitational force.\nIf I truly believed that my conscious brain (the Rider) was completely powerless to steer my massive, intuitive emotions (the Elephant), how would I speak? I would talk incredibly fast, using massive, elaborate, philosophical vocabularies, desperately trying to construct a logical cage around the wild, unpredictable actions my body was already taking.\nIf I believed that the highest state of human existence was the eradication of the ego, the physical sensation of stepping into a crowd wouldn\'t be claustrophobia. It would be a soaring, ecstatic, religious relief. The physical sensation of this belief is a feeling of immense, vibrating, porous warmth. I am not a solid object; I am a tuning fork, waiting to match the frequency of whoever is standing in front of me.',
      },
      {
        label: 'PRE-STORY IMPROV FOCUS (THE CRUCIBLE: THE MATRIX CROSS)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with invasive empathy and the suppression of defensive instincts.\n\n* The Exercise: The "Matrix Cross." The actor playing Johnny is blindfolded (representing the dominance of the intuitive Elephant over the seeing Rider). The director places three other actors in the room. Each of these actors is assigned a radically different, hostile physical action: one is weeping hysterically, one is screaming in absolute rage, and one is shivering in terrified silence.\n* The Task: The blindfolded actor must move blindly through the room until they physically bump into one of the hostile actors. Once contact is made, the actor playing Johnny must not pull away. They must physically absorb the energy of the partner. If the partner is screaming, Johnny must not scream back; he must find the exact physical posture that perfectly cradles, absorbs, and harmonizes with the screaming partner\'s tension.\n* The Rider\'s Babble: While doing this, the blindfolded actor must talk continuously, out loud, attempting to formulate complex, pseudo-philosophical, highly articulate reasons for why the partner is screaming, acting as the frantic PR agent for the emotional encounter. When the actor can blindly absorb the rage of a partner while delivering a flawless, warm, post-hoc monologue about the necessity of their anger, the baseline of the Elephant Whisperer is established.',
      },
    ],
  },
  {
    number: '04',
    title: 'PHYSICAL GROUNDING',
    tag: 'THE DRIVESHAFT U-JOINT & CB DEBATE',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, heavy, grease-stained reality of the highway, providing a stark physical contrast to the esoteric, psychological nature of his dialogue.',
    details: [
      {
        label: 'THE INDEPENDENT ACTIVITY',
        content:
          'Johnny is parked on the shoulder of the highway in the sweltering heat, manually replacing a massive, heavy-duty universal joint (U-joint) on the driveshaft of his 18-wheeler.\n\n* The Task: He must lie on his back on a mechanic\'s creeper, sliding under the dripping, greasy undercarriage of the rig. He must use heavy steel wrenches, a grease gun, and a heavy mallet to pound the rusted steel bearings out of the yoke, pack the new bearings with thick, blue lithium grease, and realign the massive steel driveshaft.\n* The Pressure: The truck is parked on a slight, dangerous incline in the mud. The sheer weight of the rig is groaning above him. He is covered in sweat, dirt, and oil. Furthermore, he is currently engaging in a complex, multi-person debate on his headset microphone with three rival truckers on the open channel regarding the philosophy of "Fairness."\n* The Execution: The actor must perform this grueling, filthy, heavy-duty mechanical task with absolute, joyful reverence. He treats the steel axles of the truck the same way he treats the moral axles of society. He applies the grease with loving, intimate care. When a bolt refuses to turn and he crushes his knuckle against the steel, he does not curse in anger. He laughs, wiping the blood on his jeans, and speaks into his headset, creating an elaborate, philosophical metaphor comparing the rusted bolt to a society that has lost its "Authority" foundation. This activity drills the core physical paradox of the character: performing brutal, heavy-machinery labor while operating a mind that flies in the clouds of high moral psychology.',
      },
    ],
  },
  {
    number: '05',
    title: 'DISCOVERING PSYCHOLOGY (NEVER ASSIGNING IT)',
    tag: 'THE WEAPONIZED EMPATHY TRIALS',
    objective:
      'We must test Johnny\'s Haidt-inspired moral empathy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "nice guy." We must force the actor into situations where his empathy is violently weaponized against the dark philosophies of the basin.',
    instances: [
      {
        id: 'INSTANCE_1',
        title: 'Instance 1: The Triggering of Disgust and Sanctity (vs. Heckran Costello 021)',
        description:
          'Heckran Costello (021), the eugenic coroner, is operating his massive incinerator. Costello views human remains as biological trash, burning the unidentified bodies of the poor to optimize the genetic and statistical hygiene of the basin. Johnny\'s rig breaks down near the morgue. Johnny walks around the back of the facility and sees Costello casually, brutally kicking a child\'s corpse into the fire.\n* Expected Behavior: Pulling a weapon, shouting for the police, or heroically attacking the coroner.\n* Discovered Behavior: A catastrophic, overwhelming, biological wave of Disgust. Johnny\'s body reacts before his brain can process it. The actor must execute a sudden, violent, full-body gag reflex. He drops to his knees in the mud, clutching his stomach, physically nauseated by the absolute violation of the "Sanctity" foundation. The human body is sacred, and Costello is treating it like garbage.\nBut the true psychological discovery occurs a moment later. Johnny recovers. He stands up. He looks at Costello, who is calmly explaining the logic of eugenics. Johnny does not punch him. Johnny strains with all his might to cross the moral matrix. The actor\'s face contorts with the agonizing mental effort of trying to understand a monster. And then, the terrifying empathy clicks. Johnny\'s eyes pool with tears. He looks at Costello and speaks with heartbreaking, profound pity: "You think you are saving the world, doc. Your \'Care\' axle is just spinning in the mud. You care so much about the numbers that you forgot what a soul looks like. You\'re burning them because you\'re terrified of the mess they leave behind." He discovers that finding the humanity inside a eugenicist is the most painful, exhausting labor in the world.',
      },
      {
        id: 'INSTANCE_2',
        title: 'Instance 2: The Pity for the Void (vs. The Pilot 020)',
        description:
          'The Pilot (020), the postmodern nihilist smuggler who believes in absolutely nothing, is broadcasting his cynical, apathetic worldview on an open CB frequency, mocking the drivers who care about their families and their cargo.\n* Discovered Behavior: Absolute, warm, invading, psychological immersion. Johnny does not argue the logistics of nihilism. He listens to the cadence, the pitch, and the timbre of The Pilot\'s voice. The actor\'s body relaxes into the driver\'s seat of the rig. He picks up the mic. He bypasses the Rider and speaks directly to The Pilot\'s Elephant. He lowers his voice to a soft, intimate, devastating register. "You talk a big game about the void, buddy. You say you cut all the ropes. But I hear that little rattle in your chest. You didn\'t cut the ropes because you love the free-fall. You cut the ropes because you were terrified they were gonna snap. It\'s freezing out there with no tethers, ain\'t it? Come on down to channel four. You don\'t have to fly alone tonight." Johnny discovers that his empathy acts as a master key, easily unlocking the psychological fortresses of the most hardened, cynical nihilists in the basin. The Pilot goes dead silent, completely undone by a man who refuses to fight him.',
      },
    ],
    details: [
      {
        label: 'POINT-OF-VIEW WORK (THE INTERNAL MONOLOGUE)',
        content:
          '"Feel her sway. The load is heavy tonight. The whole basin is shifting in the back. You can feel it in the steering wheel. They\'re all out there in the dark, screaming at each other, killing each other over dirt and money, and they don\'t even realize they\'re all riding in the same trailer. They think their anger is logical. But it\'s just the Elephant stampeding. They\'re terrified. I can feel the terror vibrating right up through the floorboards. I have to keep the wheels on the road. I have to keep talking. If I keep spinning the radio, if I keep finding the words, maybe I can convince the Rider to pull back on the reins before the whole damn truck goes over the cliff. I am the axle. I have to bind them together."',
      },
      {
        label: 'THE DIVERGENCE LIST',
        content:
          '* Johnny believes his elaborate philosophical justifications on the radio are the product of high-level reasoning. The truth is, his reasoning is a frantic, post-hoc illusion; his body acts on pure, volatile emotional impulse, and his intellect is just a terrified passenger trying to explain the crash after it happens.\n* Johnny believes he can empathize with anyone and bring them into the "hive." The truth is, some creatures in the basin (like Misero or Scavullo) operate on a frequency of pure, sadistic evil that lacks the moral foundations entirely; when Johnny tries to empathize with absolute evil, it permanently damages his own psyche.\n* Johnny believes he loves the collective super-organism. The truth is, he is profoundly, unspeakably lonely. He merges with the hive and pries into the souls of strangers because if he is left alone in silence with his own individual thoughts, he has no idea who he actually is.',
      },
    ],
  },
  {
    number: '06',
    title: 'DERIVING THE PHYSICAL CHOICE',
    tag: 'THE ELEPHANT\'S SWAY & THE RIDER\'S CHATTER',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the grease-monkey activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is a massive, intuitive Elephant, and his mouth is a frantic, rationalizing Rider?',
    details: [
      {
        label: 'THE PHYSICAL BASELINE: THE ELEPHANT\'S SWAY AND THE RIDER\'S CHATTER',
        content:
          'Johnny\'s physical life is defined by a massive, profound disconnect between the momentum of his body and the speed of his intellect.\n\n* The Posture (The Elephant\'s Sway): The actor must center their entire physical weight low, in the gut and the pelvis. Johnny is a big, heavy man who carries the momentum of a forty-ton truck. He does not stop on a dime. He lumbers. When he walks, he rolls his weight heavily from side to side, a permanent, rhythmic sway in his gait, mimicking the suspension of a big rig on a bad road. When he stands still, he leans heavily on whatever is available--a doorframe, a tire, a counter--grounding his massive intuitive body against the earth.\n* The Gestures (The Heavy Reach): His physical movements are slow, warm, and invasive. He uses large, sweeping, welcoming gestures. He constantly attempts to close the physical distance, offering heavy handshakes, placing a massive, grease-stained hand on a stranger\'s shoulder, seeking the tactile connection of the hive.\n* The Voice (The Rider\'s Chatter): While his body is heavy and slow, his voice and his intellect operate at blinding speed. This is the paradox. The actor must deliver highly complex, philosophical, polysyllabic dialogue at a rapid, folksy, non-stop clip. He speaks with a warm, Southern-tinged, radio-DJ cadence, but the vocabulary is startlingly academic. He uses the constant, rapid flow of words to justify the heavy, emotional lumbering of his body.\n* The Ocular Reality (The Empathetic Lock): When Johnny asks a question, he does not break eye contact. He stares with a deep, liquid, terrifyingly sincere openness. The actor must project the sensation of actively drinking in the scene partner\'s emotional state, absorbing their micro-expressions like a sponge.',
      },
      {
        label: 'DRILLING THE IMPEDIMENT',
        content:
          'The actor must practice moving through a physical space under the constraint of a divided nervous system.\n\n* The Drill: The actor must cross a room, navigate obstacles, and forcefully embrace a scene partner who is trying to push them away.\n* The Impediment: The actor\'s body must move with the heavy, unthinking, emotional gravity of the Elephant--acting purely on the intuitive desire to hug the partner. But simultaneously, the actor must speak at hyperspeed, delivering a hyper-rational, philosophical monologue explaining why the hug is structurally necessary for the survival of the community. The body does not listen to the brain; the brain merely narrates the body.',
      },
      {
        label: 'THE PORTABILITY CHECK (VS. SALVATOR CRISTANTEMO 035)',
        content:
          'Would this heavy, swaying, rapid-fire, invasive empathy work for Salvator Cristantemo (035), the Ascetic Blaster who is also a massive, physically imposing man?\n\n* The Test: No. Salvator is massive, but Salvator is pressurized and disciplined. Salvator bounces on the balls of his feet; his energy is contained, explosive, and upward. Salvator enforces boundaries. Johnny is uncontained, swaying, and horizontal. Johnny destroys boundaries. Salvator sublimates his emotions to build walls; Johnny bleeds his emotions all over the floor to melt the walls down. The physical choice is earned because it is uniquely rooted in the divided, empathetic philosophy of Haidt\'s moral psychology.',
      },
    ],
  },
  {
    number: '07',
    title: 'BRINGING IT TO TEXT AND PARTNER',
    tag: 'THE JACKKNIFE ON THE AUTOMATED HIGHWAY',
    objective:
      'We place this heavy, empathetic, philosophically babbling architecture into direct dramatic collision with its absolute philosophical and structural antithesis: the sterile, frictionless, hyper-individualized machine of the corporate Leviathan.',
    quote:
      'You built a beautiful, frictionless road, Mr. Daughtry. You optimized the Liberty and you engineered the Fairness. But you forgot the Sanctity. You built a road with no soul. A road where men aren\'t allowed to talk to each other is a graveyard. My Elephant felt the dead air, sir. My truck didn\'t crash because of a bad tire. It crashed because it couldn\'t bear to drive another mile in a world that sterile. I blocked your lane to remind your drivers that they belong to a hive.',
    details: [
      {
        label: 'THE TEXTUAL ENCOUNTER',
        content:
          'Johnny Walkman is driving his rig down the basin\'s new, immaculate, fully automated corporate logistics highway. The highway is owned and operated by Prometheus Postmodern Daughtry (023). Prometheus demands absolute, frictionless obedience; his drivers are forbidden from using CB radios, forbidden from deviating from the algorithm, and stripped of all individuality. Johnny\'s heavy, swaying rig accidentally blows a tire, violently swerves, and spectacularly jackknifes, completely blocking Daughtry\'s flagship automated lane, bringing millions of dollars of commerce to a grinding halt. Prometheus arrives on the scene in a black helicopter, surrounded by armed corporate security, furious at the disruption of his sterile Leviathan.',
      },
      {
        label: 'THE EXECUTION AS REPETITION',
        content:
          'The actor playing Johnny must never deliver his lines as a defensive, apologetic worker, nor as a screaming, anti-corporate rebel. He must climb down from his wrecked cab, wipe the grease off his hands, and engage with the furious, terrifying CEO with microscopic, joyful, empathetic precision.\nWhen Prometheus screams about "efficiency," "the destruction of capital," and "the rules of the road," Johnny must process his words as the tragic, lonely ravings of a man who has amputated his own soul. Every line Johnny delivers must be a heavy, rapid-fire, philosophical justification for the crash. He speaks with the deep, resonant, unshakeable certainty of a prophet explaining a miracle to a banker.',
      },
      {
        label: 'THE SPECIFIC SUBSTITUTION',
        content:
          'For the actor playing Johnny, Prometheus Daughtry cannot be treated simply as a dangerous billionaire.\n\n* The Substitution: The actor must substitute Prometheus for a brilliant, severely autistic, profoundly isolated child who has spent three years building a perfectly sterile, flawless Lego city in a locked bedroom, screaming in terror because Johnny accidentally stepped on a plastic building block and let the outside air into the room.\nWhen Prometheus points to the wrecked truck and demands to know why Johnny broke the rules of the automated lane, Johnny does not cower. He leans his massive weight against the smoking tire of his rig. He looks at Prometheus and delivers his post-hoc rationalization with terrifying, warm sincerity.',
      },
    ],
  },
  {
    number: '08',
    title: 'VERIFICATION AND CORRECTION',
    tag: 'DISSOLVING THE FIRING SQUAD INTO THE HIVE',
    objective:
      'Nothing built in isolation is proven until it survives physical and psychological contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie survival instincts when real, overwhelming violence threatens his existence.',
    alert:
      'VERIFICATION PROTOCOL EXECUTED:\nWhen the lasers hit his chest, Johnny\'s muscles must not contract into a defensive, cowering ball. The actor must execute a sudden, massive, physiological relaxation. He must actively flip the "Hive Switch." He closes his eyes for a micro-second, taking a deep, slow inhalation, intentionally dissolving his own individual ego. He is no longer Johnny Walkman; he is the avatar of the community.\nHe lets a radiant, genuine smile of absolute love spread across his face, takes a heavy, swaying step forward directly into the laser sights, and speaks to the contractors:\n"You boys are tired. You\'re working sixty hours a week for a man who doesn\'t even know your names. You\'re holding those rifles because you think you owe him Loyalty. But your Loyalty axle is bolted to a ghost. Look at me. I know your hands are shaking. Put the guns down. Step out of the cold. You don\'t have to shoot a man just to keep your job. Come stand in the warm."',
    incidentFile: 'INCIDENT LOG: LASER LOCK // EXECUTIVE EXECUTION ORDER',
    details: [
      {
        label: 'THE VERIFICATION CHECK & FAILURE POINT',
        content:
          'During the confrontation, Prometheus realizes that logic and threats of lawsuits will not work against a man who views a car crash as a moral necessity. Driven to absolute, ruthless efficiency, Prometheus snaps his fingers. Six heavily armed corporate security contractors rack the slides on their assault rifles, aiming the lasers directly at Johnny\'s chest. Prometheus informs the trucker that he has five seconds to get back in his cab and move the rig, or they will execute him for industrial sabotage and push his truck into the swamp.\n* Did the physical choice survive? Did the actor maintain the Elephant\'s Sway? Did the rapid-fire Rider chatter turn into a scream of panic?\n* The Failure Point: If the actor playing Johnny gasps, raises his hands in a frantic block, stumbles backward, draws a weapon, or shows standard human adrenaline, the entire architecture of the character has collapsed. If he fights or cowers to survive, the Hive Switch is a lie.',
      },
      {
        label: 'THE CORRECTION (REBUILDING THE FOUNDATION)',
        content:
          'When the guns are drawn, Johnny\'s trauma response must be profoundly psychological, empathetic, and communal, not protective of his own flesh.\n* The Physical Rebuild: When the lasers hit his chest, Johnny\'s muscles must not contract into a defensive, cowering ball. The actor must execute a sudden, massive, physiological relaxation. He must actively flip the "Hive Switch." He closes his eyes for a micro-second, taking a deep, slow inhalation, intentionally dissolving his own individual ego. He is no longer Johnny Walkman; he is the avatar of the community.\n* The Internal Shift: The guns are not a threat to his life; they are an opportunity to bind the group. He does not look at the guns; he looks into the eyes of the young, stressed security contractors holding them.',
      },
      {
        label: 'THE EXECUTION AND RESULT',
        content:
          'The actor must let a radiant, terrifying, genuine smile of absolute love spread across his face. He takes a heavy, swaying step forward, walking directly into the laser sights. He ignores Prometheus entirely. He speaks directly to the guards, his voice dropping into a hypnotic, communal, rhythmic cadence: "You boys are tired. You\'re working sixty hours a week for a man who doesn\'t even know your names. You\'re holding those rifles because you think you owe him Loyalty. But your Loyalty axle is bolted to a ghost. Look at me. I know your hands are shaking. Put the guns down. Step out of the cold. You don\'t have to shoot a man just to keep your job. Come stand in the warm."\n* The Result: The guards, confronted by a man who projects absolute, fearless, penetrating parental love while staring down the barrel of a gun, experience a profound, agonizing cognitive dissonance. The sheer, psychotic empathy of the Big-Rig Knight shatters their corporate conditioning. They hesitate, their weapons lowering fractionally, paralyzed by a man who refuses to be an enemy. The choice is verified.',
      },
    ],
  },
  {
    number: '09',
    title: 'EXTERNAL DETAILS, LAST',
    tag: 'THE BLUE-COLLAR MONK & THE CB RELIC',
    objective:
      'Only now, after the internal reality of the Elephant\'s Sway, the Rider\'s Chatter, and the esoteric obsession with Haidt\'s moral foundations are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his fusion of massive, blue-collar industrial labor and the radiant, bizarre energy of a wandering holy man.',
    details: [
      {
        label: 'WARDROBE AND AESTHETICS (THE BASE LAYER)',
        content:
          'He wears the uniform of the road. Faded, heavy denim jeans, permanently stained at the knees and thighs with black lithium grease and motor oil. A heavy, plaid flannel shirt, the sleeves rolled up to expose thick, sun-burned forearms. His clothing is utilitarian, built for climbing under forty tons of steel.',
      },
      {
        label: 'THE HOLY RELIC (THE HEADSET)',
        content:
          'The most crucial visual element is his communication gear. He wears a high-end, heavily modified, military-grade boom-microphone headset clamped over one ear at all times. The wire runs down his back into a customized, high-powered mobile CB transceiver belted to his waist. It is his tether to the hive.',
      },
      {
        label: 'THE BOOTS AND GROOMING',
        content:
          '* The Boots: He wears massive, steel-toed engineer boots, scuffed and caked with the white limestone dust and black mud of the basin, anchoring his heavy, swaying gait to the earth.\n* The Grooming: He possesses a thick, unruly, friendly beard, flecked with gray and smelling of stale coffee. He wears a faded, sweat-stained trucker cap pushed back on his head, revealing warm, deeply lined, smiling eyes. He looks like a man who has laughed through a hurricane.',
      },
      {
        label: 'THE OLFACTORY REALITY',
        content:
          'The actor must project the distinct, heavy, comforting scent profile of the character. Johnny smells of unburned diesel fuel, pine needles, hot asphalt, old black coffee, and the sweet, synthetic tang of hand-cleaner (Gojo). He smells like a safe harbor in the middle of a storm.\n\nEvery external detail screams of a man who is entirely, aggressively comfortable in the physical world, using the heavy machinery of the basin as a conduit to broadcast his radiant, overwhelming soul.',
      },
    ],
  },
  {
    number: '10',
    title: 'NEVER ACTUALLY FINISHED (THE CATALYST OF THE VOID)',
    tag: 'THE CRUCIBLE DISMANTLING // THE GHOST BEHIND THE MIC',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Johnny Walkman, the ultimate crucible is not an encounter with a dictator, a nihilist, or a mob--he has the empathy and the verbal agility to disarm all of them. His crucible is an encounter with an entity who can see entirely through his massive, empathetic, chattering architecture and expose the terrified, ego-less void hiding behind the radio mic.',
    quote:
      'There is no hive here, Johnny. There is no moral axle. This radio, this broken gear... it isn\'t the soundtrack of a community. It is the spiritual correspondence of absolute, paralyzing terror. You pour your heart out into the radio, you dive into the minds of killers, because you are so profoundly, unspeakably terrified of who you are when the volume is turned down. You talk and you talk because if you stop, you will realize that underneath all that empathy, you have absolutely no idea who Johnny Walkman is. You aren\'t a knight of the road, child. You are just a lonely, terrified ghost who has to hijack other people\'s pain because he is too afraid to face his own.',
    details: [
      {
        label: 'THE ONGOING CRUCIBLE (VS. ADINCE LOUVIN 054)',
        content:
          'What happens when Johnny Walkman, the Elephant Whisperer, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nJohnny pulls his massive rig into the yard of The Crucible, Adince\'s abandoned railway substation. His truck is making a terrible, grinding noise. He brings a sheared, twisted steel gear from his transmission into her sunlit gallery, talking a mile a minute, delivering a brilliant, elaborate, philosophical metaphor about how the broken gear represents the collapse of "Fairness" in the basin. He expects Adince to appraise the steel and validate his philosophy. He expects the mystic to smile, engage in the debate, and join his hive.\n\nBut Adince Louvin does not smile. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the grease-stained flannel, past the headset, past the theory of the Elephant and the Rider, straight into Johnny\'s soul.\n\nThe actor playing Johnny must allow his entire, massive, swaying, empathetic fortress to be systematically, utterly obliterated in this beat.\n\nAdince does not look at the happy trucker with awe or camaraderie. She looks at Johnny with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his massive, reaching hands, and gently touches the blinking green light on his headset microphone. She tells him the terrifying, clinical truth.',
      },
      {
        label: 'TOTAL CATASTROPHIC COLLAPSE & THE SHATTERED HEADSET',
        content:
          'The actor playing Johnny must allow the Elephant\'s Sway and the Rider\'s Chatter to experience a total, catastrophic structural collapse.\nIf Johnny simply laughs, spins a new philosophical theory, and walks out, the performance is dead. The scene fails.\nThe actor must let the rapid-fire, articulate chatter instantly die in his throat. The heavy, rolling, comfortable spine must slowly, involuntarily cave inward. The massive arms must drop limply to his sides. The eyes, usually burning with warm, invasive, joyful empathy, must suddenly widen, pool with genuine, pathetic biological tears, and register absolute, suffocating silence.\n\nFor the first time in his existence, Johnny must look at a woman and realize that he cannot read her matrix, because she has already dismantled his.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the confident broadcast of the Rider, but the quiet, broken, shuddering sob of a human being whose radio has just been violently unplugged, leaving him completely naked, small, and tethered to the mud in the blinding, unbearable light of his own isolation. He stumbles backward, his massive hands reaching up to frantically tear the headset off his ear as if it were burning him, fleeing the substation not as a triumphant avatar of the collective, but as a shattered, lonely man who has finally realized he is entirely alone in the cab of his truck.\n\nThe character is never finished. Johnny Walkman remains one of the most brilliant, tragic, and terrifying anomalies in the Wiregrass basin--a broken giant driving an 18-wheeler through the dark, screaming into a microphone, desperately trying to convince the swamp to love him so he doesn\'t have to figure out how to love himself.',
      },
    ],
  },
];
