import type {
  OperationalMatrixRow,
  ProtocolPhase,
  TelemetryStat,
  Testimony,
} from '../types';

export const DOSSIER_META = {
  recordNumber: '066',
  code: 'DOSSIER 0066',
  role: 'THE BIOLOGICAL GATEKEEPER / CORRUPT CORONER',
  department: 'COUNTY CORONER OFFICE // CINDERBLOCK MORGUE // CHARNEL EXTRACTION & CREMATORIUM GRID',
  archive: 'WIREGRASS BASIN ARCHIVE // DOSSIER 066',
  status: 'STATUS: ACTIVE BIOLOGICAL PRUNING // NATIONAL EFFICIENCY // SOCIAL DARWINIST TAXONOMY',
  name: 'HECKRAN COSTELLO',
  title: '066: HECKRAN COSTELLO',
  subtitle:
    'THE BIOLOGICAL GATEKEEPER / CORRUPT CORONER | PHILOSOPHY: ARNOLD WHITE (NATIONAL EFFICIENCY & SOCIAL DARWINISM)',
  systemId: 'WHITE-066-COSTELLO-BIOLOGICAL-GATEKEEPER',
  subJurisdiction: 'WIREGRASS BASIN // COUNTY AUTOPSY SUITE & CREMATORIUM // CHARNEL SANITIZATION CORRIDOR',
  threatToBiology:
    'ARNOLD WHITE NATIONAL EFFICIENCY, EUGENIC AUTOPSY FALSIFICATION & CHARNEL METALS EXTRACTION',
  threatToBiologyDetails: {
    summary:
      'Operationalizing Arnold White\'s turn-of-the-century eugenic doctrine of "National Efficiency" and brutal Social Darwinism to classify the Wiregrass working class as delayed biological refuse. Systematically weaponizing medical monopoly, autopsy falsification, forged toxicology reports, and Charnel Black Market metals extraction to sanitize corporate homicide, destroy working-class martyrs before insurrection can spark, and protect apex industrial predators from legal interference.',
    dimensions: [
      {
        vector: 'ARNOLD WHITE\'S NATIONAL EFFICIENCY & THE PURGING OF THE UNFIT (1901)',
        altheusserianConcept: 'Eugenic Triage & Eradication of Biological Waste',
        content:
          'White argued that society is destroyed by the multiplication of the unfit and that charity artificially preserves degenerates. Costello translates this into county pathology: timber-cutter deaths, chemical solvent poisonings, and squatter mortality are not tragedies, but delayed biological pruning that fractionally increases the efficiency of the basin.',
      },
      {
        vector: 'AUTOPSY FALSIFICATION & MARTYR ERADICATION FOR THE APEX FIT',
        altheusserianConcept: 'Bureaucratic Erasure of Homicide & Social Hygiene Protection',
        content:
          'Costello views regional oligarchs (Zap Applebrooke, Theidocidy Jones) as genetically superior apex predators. He protects their sovereignty by ruling solvent poisonings as congenital heart defects, practice heatstrokes as brain aneurysms, and corporate assassinations as methamphetamine overdoses or self-inflicted accidents, destroying martyrs before insurrections can spark.',
      },
      {
        vector: 'THE EXISTENTIAL TRAUMA GAP: MORBID TERROR OF MORTALITY BEHIND THE RUBBER APRON',
        altheusserianConcept: 'Pathological Terror of Death Masked by Sociopathic Sterilization',
        content:
          'Costello\'s absolute devotion to eugenics and reduction of human corpses to bags of biological refuse is a colossal trauma shield. Terrified that a corpse once held an irreplaceable soul--which would make death real, tragic, and imminent for himself--he butchers and burns bodies to convince himself that mortality is meaningless.',
      },
    ],
  },
  operativeFunction:
    'Autonomous County Mortuary Pathology, Death Certificate & Toxicology Falsification, Charnel Black Market Salvage, Martyr Neutralization & Cremation, Apex Oligarch Shielding',
  apparatusAlignment:
    'Arnold White (National Efficiency & Social Darwinism, 1901) // Eugenic Pathology // Sovereign Administrative Erasure',
  pathologicalDefense:
    'The Mortician\'s Plumb Line, The Autopsy Stare, The Clinical Drone Masking Paralyzing Terror of Human Mortality',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  {
    label: 'VOCAL CADENCE TEMPO',
    value: '0.000 (CLINICAL DRONE)',
    subtext: 'Flat, crisp multisyllabic medical drone; zero emotional fluctuation or startle inflection',
    status: 'nominal',
  },
  {
    label: 'OCULAR BLINK RATE',
    value: '< 2 BLINKS/MIN (AUTOPSY STARE)',
    subtext: 'Dead, unblinking diagnostic ocular focus; visually dissecting bone structure and genetic flaws',
    status: 'alert',
  },
  {
    label: 'KINETIC POSTURE AXIS',
    value: '180 deg (MORTICIAN\'S PLUMB LINE)',
    subtext: 'Rigid cervical spine column, hands clasped, silent sterile glide in seamless rubber clogs',
    status: 'active',
  },
  {
    label: 'EMPATHY & GRIEF INDEX',
    value: '0.000 (PURGED)',
    subtext: 'Treating universal human dignity as a suicidal fiction; deleting corpses with zero mammalian guilt',
    status: 'eradicated',
  },
];

export const OPERATIONAL_MATRIX: OperationalMatrixRow[] = [
  {
    token: 'NATIONAL_EFFICIENCY_TRIAGE',
    state: 'WEAPONIZED',
    protocol:
      'Applying Arnold White\'s eugenic framework to view working-class mortality as delayed, necessary biological pruning.',
    active: true,
  },
  {
    token: 'MORTICIANS_PLUMB_LINE',
    state: 'ACTIVE',
    protocol:
      'Rigid, perfectly vertical spinal column and marble-statue stillness repelling physical contamination.',
    active: true,
  },
  {
    token: 'AUTOPSY_STARE',
    state: 'UNBLINKING',
    protocol:
      'Near-zero blink diagnostic ocular focus visually dissecting bone density and genetic flaws rather than human souls.',
    active: true,
  },
  {
    token: 'CLINICAL_DRONE',
    state: 'DEAFENING',
    protocol:
      'Flat, multisyllabic medical delivery suffocating emotional horror with sterile physiological terminology.',
    active: true,
  },
  {
    token: 'STERILE_GLIDE',
    state: 'ACTIVE',
    protocol:
      'Silent, smooth locomotion on white rubber surgical clogs navigating wet tile without making physical contact.',
    active: true,
  },
  {
    token: 'CHARNEL_BLACK_MARKET',
    state: 'WEAPONIZED',
    protocol:
      'Extracting titanium pins, gold teeth, and pacemakers before cremation to fence scrap and fund laboratory equipment.',
    active: true,
  },
  {
    token: 'MARTYR_ERADICATION',
    state: 'ACTIVE',
    protocol:
      'Rushing unauthorized cremations and fabricating toxicological reports to neutralize labor organizer uprisings.',
    active: true,
  },
  {
    token: 'APEX_PREDATOR_SHIELD',
    state: 'SOVEREIGN',
    protocol:
      'Ruling corporate homicides and heatstrokes as natural congenital failures to shield the genetically dominant.',
    active: true,
  },
  {
    token: 'MORTALITY_TRAUMA_ARMOR',
    state: 'CRITICAL',
    protocol:
      'Reducing human corpses to biological mechanics to insulate against paralyzing existential dread of personal death.',
    active: true,
  },
  {
    token: 'SWEDENBORGIAN_VOID_COLLAPSE',
    state: 'SHATTERED',
    protocol:
      'Total structural and physiological collapse when Adince Louvin (054) exposes the rubber apron as a mask of terror.',
    active: true,
  },
];

export const TESTIMONIES: Testimony[] = [
  {
    name: 'R.C. Spurl',
    role: 'Rogue State Trooper // Divine Moral Law',
    recordId: '005',
    quote:
      'The Rogue State Trooper relies on objective truth to enforce divine justice. Spurl despises Costello, knowing the coroner covers up murders. Their standoffs in the morgue are legendary collisions of moral law versus biological nihilism.',
  },
  {
    name: 'Saul Saint Nikadimus',
    role: 'Cultural Launderer // Aesthetic Extraction',
    recordId: '012',
    quote:
      'The Cultural Launderer engages in a ghoulish, transactional trade with Costello. While Nikadimus harvests the cultural artifacts of the dead (journals, clothing), Costello harvests their physical scrap metal. They are two vultures picking different parts of the same carcass.',
  },
  {
    name: 'Zap Applebrooke',
    role: 'PR Architect // Corporate Image Management',
    recordId: '004',
    quote:
      'The PR Architect needs Costello to maintain the illusion of a safe corporate environment. Applebrooke thinks he is just buying a corrupt official; he has no idea Costello views him as a eugenic superman.',
  },
  {
    name: 'Theidocidy Jones',
    role: 'Gridiron Warlord // Sovereign Crucible',
    recordId: '026',
    quote:
      'Confronted with the Warlord, Costello feels a deep philosophical kinship. He does not judge Jones for killing the boy; he views Jones\'s brutal practice field as a perfectly designed evolutionary filter to find the strong.',
  },
];

export const PROTOCOL_PHASES: ProtocolPhase[] = [
  {
    number: '1',
    title: 'Given Circumstances',
    tag: 'LOGISTICAL & PHILOSOPHICAL BASELINE',
    objective:
      'The first phase requires a rigorous, unsentimental cataloging of the character\'s physical, logistical, and medical reality. The actor must entirely discard the modern, liberal instinct for "human rights," "dignity in death," or "medical ethics." To Costello, medical ethics are a pathetic fiction invented to slow down human evolution.',
    details: [
      {
        label: 'Objective Facts & Autonomy',
        content:
          '* Costello operates completely autonomously inside the county morgue, a cinderblock fortress of stainless steel, humming refrigeration units, and heavy industrial drains. He is the only licensed mortician within forty miles.\n* He actively falsifies public records to protect the elite. If a Glopratchet worker dies of toxic solvent exposure, Costello rules it "congenital heart failure." If one of Theidocidy Jones\'s football players dies of heatstroke, Costello rules it an "undetectable pre-existing condition."\n* He operates a highly lucrative Charnel Black Market. Viewing the underclass as biological waste, he extracts gold teeth, titanium surgical pins, and pacemakers before incinerating unclaimed bodies, fencing the salvaged materials to fund his pristine laboratory equipment.\n* He actively eradicates martyrs. If Camp Indians (010) needs a dead labor organizer\'s body to spark a Sorelian riot, Costello rushes a legal cremation and fabricates a public toxicology report claiming the organizer was high on methamphetamine, neutering the myth.',
      },
      {
        label: 'Internal Reality & Core Beliefs',
        content:
          '* Costello believes that poverty, addiction, and physical weakness are genetic diseases. The basin is rotting because it is burdened by a genetically and morally inferior underclass.\n* He believes that compassion is a biological error. Keeping the weak alive actively poisons the human gene pool.\n* He believes that men like Zap Applebrooke and Sheriff Ryan David are apex predators. Their wealth and power are mathematical proof of their genetic superiority. Serving them is his evolutionary duty.\n* He believes he is the great purifier. The crematorium oven is not a tragic necessity; it is a holy, cleansing fire that burns away the biological mistakes of the universe.',
      },
      {
        label: 'Relational Network In The Basin',
        content:
          '* R.C. Spurl (005): The Rogue State Trooper relies on objective truth to enforce divine justice. Spurl despises Costello, knowing the coroner covers up murders. Their standoffs in the morgue are legendary collisions of moral law versus biological nihilism.\n* Saul Saint Nikadimus (012): The Cultural Launderer engages in a ghoulish, transactional trade with Costello. While Nikadimus harvests the cultural artifacts of the dead (journals, clothing), Costello harvests their physical scrap metal. They are two vultures picking different parts of the same carcass.\n* Zap Applebrooke (004): The PR Architect needs Costello to maintain the illusion of a safe corporate environment. Applebrooke thinks he is just buying a corrupt official; he has no idea Costello views him as a eugenic superman.',
      },
    ],
    alert:
      'The Gap (The Engine of the Character): Costello believes he is a transcendent, scientifically objective, post-human observer--a man who has entirely conquered the pathetic, sentimental illusion of the human soul. The reality--the tragic, profoundly buried gap the actor must navigate--is that Costello\'s absolute, hyper-clinical devotion to eugenics is a massive, agonizing trauma response to his own paralyzing terror of death. He reduces human beings to "biological mechanics" and "genetic refuse" because if he ever allowed himself to admit that a corpse used to contain a beautiful, irreplaceable, infinite human soul, the sheer, crushing horror of his daily environment would shatter his mind. He butchers the dead, burns them, and strips them of their dignity to prove to himself that death is meaningless. His social Darwinism is just a desperate, sophisticated armor worn by a man who is absolutely terrified of the dark.',
  },
  {
    number: '2',
    title: 'Want, Obstacle, Relationship',
    tag: 'TACTICAL INTERPERSONAL DOMINATION',
    objective:
      'We must translate the esoteric, macro-scale philosophy of Arnold White\'s National Efficiency into a specific, high-stakes, actionable beat. The weaponization of the autopsy cannot be acted abstractly; it must be grounded in tactical, interpersonal domination and immediate, physical desecration.',
    details: [
      {
        label: 'The Specific Want (The Objective)',
        content:
          'It is 4:00 AM in the freezing, brightly lit autopsy suite. The body of a beloved, local labor organizer has just been brought in, beaten to death by corporate contractors. Camp Indians (010) and a crowd of furious locals are gathering outside the gates, planning to parade the body at dawn to spark a violent, Sorelian insurrection against the elites.\nIn this exact beat, Costello wants to eradicate the martyr. His objective is to legally, permanently destroy the body and the narrative before the sun comes up. He wants to execute a rapid, unauthorized cremation, and immediately sign a falsified toxicology report stating the organizer died of a massive, self-inflicted methamphetamine overdose. He wants to strip the corpse of its political power, proving that the victim was just a biological degenerate.',
      },
      {
        label: 'The Concrete Obstacle',
        content:
          'The arrival of a young, idealistic county deputy who has been assigned to guard the body until a state investigator arrives. The deputy is standing by the stainless steel table, refusing to let Costello begin the cremation process, citing state law and moral decency. The obstacle is a human being attempting to enforce the "rules" of a civilized society against the absolute authority of the biological gatekeeper.',
      },
      {
        label: 'Relationship Mapping',
        content:
          '* From the Deputy: Costello needs absolute, shivering, administrative compliance. He relates to the deputy not as a colleague, but as an inefficient, sentimental roadblock that must be psychologically bulldozed.\n* From the Corpse: He relates to the dead labor organizer with profound, chilling disgust. The body is a piece of toxic waste that threatens to contaminate the social order.\n* From the Crematorium: He relates to the massive, steel incinerator door as the gates of heaven. It is the ultimate tool of purification.',
      },
    ],
  },
  {
    number: '3',
    title: 'Personalizing the Circumstances',
    tag: 'SENSORY IMMERSION & THE CRUCIBLE',
    objective:
      'The actor must engage their sensory and kinesthetic imagination to locate the terrifying, breathless reality of a man who views universal humanism as a suicidal lie, and who experiences the mutilation of a corpse as a clean, natural administrative duty.',
    details: [
      {
        label: 'The "Magic If"',
        content:
          '* If I genuinely, physically believed that a poor, struggling factory worker was biologically identical to a cockroach--and that a billionaire CEO was biologically identical to a lion--how would I perform an autopsy on the worker? I would not perform it with reverence. I would perform it with the brisk, annoyed efficiency of a man taking out the garbage. I would feel a deep, physical revulsion at the weakness of the flesh.\n* If I truly believed that burning a martyr\'s body was the only way to save my civilization from a violent uprising of the "unfit," how would I turn on the incinerator? I would not hesitate. The physical sensation of this belief is a complete, total absence of guilt. I am a surgeon cutting out a tumor to save the host.\n* If my laboratory was the only place in the world where the messy, chaotic biology of the basin was perfectly controlled, what would the air feel like? The physical sensation is one of freezing, crisp, intoxicating sterility. The 60-degree air, the smell of bleach, and the humming fluorescent lights are my sanctuary. I do not sweat. I am completely, utterly immaculate.',
      },
      {
        label: 'Pre-Story Improv Focus (The Crucible)',
        content:
          'The actor must train their central nervous system to develop a visceral, physical relationship with the total eradication of empathy and the clinical categorization of human life.\n* The Exercise: The "Eugenic Triage." The actor is placed in a rehearsal room set up like a sterile intake desk. Five other actors enter the room, playing desperate citizens begging for a lifesaving medical procedure. The actors present their cases: a brilliant artist, a struggling mother, a wealthy executive, a disabled veteran.\n* The Task: The actor playing Costello must interview them and approve only one for survival, based entirely on brutal, social-Darwinist metrics of "National Efficiency," explicitly explaining to the rejected actors why they are biologically useless.\n* The Psychological Condition: The actor must completely suppress the human instinct to pity the weeping partners. The actor must look at them with a terrifying, unblinking, diagnostic stare. They must ask degrading, clinical questions about their genetic history and economic output, logging the answers on a clipboard. They must deliver the rejections in a flat, soothing, medical monotone. When the actor can look a weeping mother in the eye and calmly inform her that her death is a net positive for the species without a single spike in their heart rate, the baseline of the Biological Gatekeeper is established.',
      },
    ],
  },
  {
    number: '4',
    title: 'Physical Grounding',
    tag: 'INDEPENDENT ACTIVITY & STERILE PRECISION',
    objective:
      'Acting is physical behavior executed under real constraints. The actor must master an independent task that grounds them in the demanding, agonizingly precise, and gruesome reality of the morgue, providing a stark physical contrast to the elevated, philosophical nature of his eugenic theories.',
    details: [
      {
        label: 'The Independent Activity',
        content:
          'Costello is standing over a stainless steel autopsy table under glaring surgical lights. The body of an unclaimed drifter lies on the table.',
      },
      {
        label: 'The Task & Hardware',
        content:
          'He must physically extract a valuable, titanium orthopedic pin from the corpse\'s shattered femur before pushing the body into the crematorium. He must use a heavy, stainless-steel bone saw, scalpels, and heavy surgical retractors to access the bone.',
      },
      {
        label: 'Physical Constraints & Biomechanical Leverage',
        content:
          'The tools are heavy, wet, and require immense physical torque to cut through bone. He is wearing heavy rubber gloves, a thick black rubber apron over pristine scrubs, and a clear plastic face shield. The smell of the open cavity is horrific.',
      },
      {
        label: 'Execution & Ritual Desecration',
        content:
          'The actor must perform this horrific, gruesome biological task with the effortless, terrifying, rhythmic precision of a master jeweler dismantling a watch. He does not muscle the saw with frantic effort; he uses perfect, locked-out biomechanical leverage. He hums a piece of classical music, completely unbothered by the gore. When the bone cracks, he does not flinch. He retrieves the bloody titanium pin, washes it meticulously in a stainless sink, and places it in a velvet-lined lockbox with a terrifying, gentle reverence. This activity drills the core physical paradox of the character: executing acts of absolute desecration with the pristine, sanitized focus of a high priest.',
      },
    ],
  },
  {
    number: '5',
    title: 'Discovering Psychology (Never Assigning It)',
    tag: 'TESTING THE WHITEAN MATRIX',
    objective:
      'We must test Costello\'s White-inspired philosophy against unpredictable, highly stressful stimuli across multiple, varied partner encounters to ensure the behavior is genuine, rather than a forced intellectual posture of playing a "creepy mortician." We must force the actor into situations where his biological taxonomy clashes violently with the shifting moral landscapes of the basin.',
    instances: [
      {
        id: 'zap-applebrooke',
        title: 'Instance 1: The Protection of the Apex Predator (Zap Applebrooke - 004)',
        description:
          'Zap Applebrooke, the PR Architect, has come to the morgue. A Throttle-Lock line worker has died horribly from exposure to illegal agricultural solvents. Zap needs the death ruled natural to avoid a multi-million-dollar EPA shutdown. Zap attempts to use his Bernaysian charm, handing Costello an envelope of cash and promising to fund a new wing of the morgue, believing he is simply bribing a corrupt official.\n\nDiscovered Behavior: A terrifying, cold, profound biological allegiance. Costello does not look at the cash. The actor\'s body settles into a state of absolute, crisp respect. He looks at Zap\'s seersucker suit and sees a genetic superior, an architect of civilization. He does not feel guilt; he feels honor. He speaks in a hushed, clinical, soothing drone: "There is no need for the envelope, Mr. Applebrooke. The deceased possessed a severe, congenital heart defect. He was biologically compromised long before he stepped onto your factory floor. It is a tragedy of his own genetics. I will release the report in an hour. Your operations will not be disturbed by the failure of the unfit." He discovers that he takes profound, icy, ecstatic joy in using his scalpel as a shield to protect the "rulers" of the earth.',
      },
      {
        id: 'theidocidy-jones',
        title: 'Instance 2: The Shielding of the Crucible (Theidocidy Jones - 026)',
        description:
          'Theidocidy Jones, the Gridiron Warlord, has sent a 16-year-old football player to the morgue, dead from catastrophic heatstroke induced by Jones\'s brutal, criminal August practices. The Booster Club is in a panic. Jones arrives, furious and defensive, demanding Costello fix the paperwork to protect the team\'s sovereignty.\n\nDiscovered Behavior: Absolute, clinical, dark synergy. Confronted with the Warlord, Costello feels a deep, philosophical kinship. He does not judge Jones for killing the boy. He views Jones\'s practice field as a perfectly designed evolutionary filter. The actor must execute a sharp, medical nod of approval. "You tested the herd, Coach," Costello whispers, filing out the death certificate. "The boy\'s thermodynamics failed. He lacked the genetic stamina for the crucible. If he had lived, he would have only passed that weakness on. I am ruling it an undetectable brain aneurysm. Continue the drills. Find the strong." He discovers that he views the brutal violence of the basin\'s warlords as a beautiful, necessary mechanism of natural selection.',
      },
      {
        id: 'rc-spurl',
        title: 'Instance 3: The Lie vs. The Moral Law (R.C. Spurl - 005)',
        description:
          'R.C. Spurl, the Rogue State Trooper, violently kicks open the doors to the autopsy suite. Spurl is dragging a body bag containing a murdered informant--a man who was clearly executed with a close-range gunshot to the back of the head. Spurl, operating on absolute, divine moral law, demands that Costello immediately rule it a homicide so Spurl can unleash hell on the cartel.\n\nDiscovered Behavior: Absolute, cosmic, suffocating bureaucratic nihilism. Costello views Spurl\'s "moral crusade" as a dangerous, archaic hallucination that disrupts the efficiency of the basin. The actor must execute a sudden, physiological hardening into absolute, administrative rigidity. He unzips the bag, glances at the bullet hole, and slowly strips off his gloves. He looks at the furious, righteous Trooper with dead, unblinking eyes. "The angle of the wound is entirely consistent with a tragic, self-inflicted hunting accident, Trooper Spurl. The deceased was a known depressive with a history of inefficiency. The file is closed. You have no corpse, which means you have no murder, which means you have no jurisdiction. Remove your boots from my sterile field." He discovers that the sheer, faceless weight of a medical stamp is infinitely more powerful than a crusader\'s gun.',
      },
    ],
    details: [
      {
        label: 'Point-of-View Work (The Internal Monologue)',
        content:
          '"Look at them. The meat. The failures. They smoked, they drank, they worked in the poison, and they died because they were too weak to evolve. The people outside weep for them. They light candles and demand justice. Idiots. Justice is a biological impossibility. The lion does not weep when it breaks the neck of the gazelle; it eats. I am the stomach of this county. I digest the weak so the strong can thrive. My autopsy reports are not lies; they are the true taxonomy of the world. Zap Applebrooke is the future. These bodies are the past. Burn them. Burn them all down to white ash, sweep them down the drain, and let the species move forward."',
      },
      {
        label: 'The Divergence List',
        content:
          '* Costello believes his Social Darwinism makes him a brilliant, objective scientist of the human race. The truth is, his entire eugenic framework is a massive, untreated trauma response; he categorizes the dead as "waste" because he is profoundly, agonizingly terrified of his own inevitable mortality.\n* Costello believes he is the equal partner of the apex predators like Zap Applebrooke. The truth is, Applebrooke views Costello as a useful, pathetic, easily bought servant. The moment Costello becomes a liability, the "elite" will dispose of him with the exact same ruthless efficiency he uses on the poor.\n* Costello believes his sterile environment insulates him from the soul. The truth is, if he ever encounters a force that forces him to actually look at the spiritual reality of the bodies he butchers (like a true mystic), his clinical armor will instantly shatter, and the terrified, shivering man underneath the rubber apron will be brutally exposed.',
      },
    ],
  },
  {
    number: '6',
    title: 'Deriving the Physical Choice',
    tag: 'BIOMECHANICAL RIGIDITY & AUTOPSY STARE',
    objective:
      'We look back at the physical work, the sensory constraints of the Crucible, and the bone-sawing activity to isolate the biomechanical architecture of the character. How does a man walk, sit, and breathe when his body is the physical anchor for absolute, calculated, eugenic eradication?',
    cards: [
      {
        title: 'The Posture (The Mortician\'s Plumb Line)',
        content:
          'The actor must locate absolute, terrifying vertical neutrality. His spine is perfectly straight, locked into a rigid column. His shoulders are pulled back, but relaxed. When he stands, he frequently clasps his hands together at his waist or behind his back, keeping his extremities contained and uncontaminated. He stands with the unbothered, absolute stillness of a marble statue in a graveyard.',
        subtext: 'Vertical Axis: Absolute 180 deg Neutrality // Spinal Lock',
      },
      {
        title: 'The Gait (The Sterile Glide)',
        content:
          'When he walks, he does not stomp or march. He glides. He wears thick, rubber-soled surgical clogs. He moves with a silent, perfectly measured, smooth momentum across the wet tile floor of the morgue. He navigates physical space without ever brushing against a doorframe or another person, repelling physical contact.',
        subtext: 'Locomotion: Low Friction Frictionless Momentum',
      },
      {
        title: 'The Ocular Reality (The Autopsy Stare)',
        content:
          'This is the core of the physical choice. Costello uses eye contact to perform a living autopsy. The actor must drastically reduce their blink rate to almost zero. When someone speaks to him, he looks at them with the heavy, unreadable, diagnostic clarity of a doctor examining a tumor. He does not look into their soul; he visually dissects their bone structure, their weight, and their genetic flaws.',
        subtext: 'Blink Rate: < 2/min // Cold Diagnostic Analysis',
      },
      {
        title: 'The Vocal Impediment (The Clinical Drone)',
        content:
          'He completely eradicates passion, speed, anger, or emotional fluctuation from his voice. He speaks in a flat, crisp, perfectly enunciated, medium-pitched drone. His phrasing is heavily sanitized, utilizing multisyllabic, medical terminology to drain the emotional horror out of any situation. He does not yell; he simply allows the deadening weight of his vocabulary to suffocate the listener.',
        subtext: 'Cadence: Sanitized Physiological Vocabulary',
      },
    ],
    details: [
      {
        label: 'Drilling the Impediment',
        content:
          'The actor must practice delivering catastrophic, deeply offensive dialogue while physically navigating the profound constraint of absolute, clinical deadness.\n* The Drill: The actor must engage in a high-stakes scene with a partner who is weeping, screaming, and attempting to physically demand the truth about how their loved one was murdered.\n* The Impediment: The actor playing Costello must absolutely refuse to show human empathy or the mammalian startle reflex. They must maintain the Mortician\'s Plumb Line. They must look at the grieving partner and deliver a devastatingly precise, medically sanitized, falsified explanation of the death, citing complex physiological terminology. The actor must use the Clinical Drone to completely neutralize the partner\'s emotional breakdown, proving that medical authority is an impenetrable, sociopathic armor.',
      },
      {
        label: 'The Portability Check',
        content:
          'Would this rigid, gliding, whispering, clinical physicality work for Saul Saint Nikadimus (012), the Cultural Launderer who is also a man of sterile extraction?\n* The Test: No. Nikadimus is a gallerist and an aesthete. Nikadimus hovers, leaning away from the dirt, disgusted by the smell, using the "curatorial pinch" to handle objects because he fears contamination. Costello is a surgeon. Costello does not hover; he plunges his hands directly into the chest cavity, covered in blood and rubber, totally unbothered by the gore. Nikadimus is afraid of the biology; Costello is the master of it. The physical choice is earned because it is uniquely rooted in White\'s theory of biological efficiency and the hands-on mechanics of the morgue.',
      },
    ],
  },
  {
    number: '7',
    title: 'Bringing It to Text and Partner',
    tag: 'THE COLLISION OF INK AND CRUSADE',
    objective:
      'We place this rigid, sterile, eugenic architecture into direct dramatic collision with its absolute philosophical and moral antithesis: the violent, transcendent, universal justice of the Highway Ronin.',
    details: [
      {
        label: 'The Textual Encounter',
        content:
          'It is 3:00 AM inside the freezing, brightly lit autopsy suite. R.C. Spurl (005), the Rogue State Trooper, has just violently kicked open the double doors. Spurl has dragged a body bag into the room. Inside is a local mechanic who was murdered by Glopratchet corporate security for refusing to sell his land. The body has clear, undeniable defensive wounds and a crushed skull. Spurl, operating on Carlyle\'s absolute moral law, demands that Costello immediately document the murder, sign the homicide report, and release the body to the state investigators so Spurl can unleash divine retribution on the elites.',
      },
      {
        label: 'The Execution as Repetition',
        content:
          'The actor playing Costello must never deliver his lines as a frightened, guilty accomplice, nor as a sneering cartoon villain. He must process Spurl\'s reliance on "justice" and "truth" with microscopic, terrifying, clinical precision, treating the Trooper\'s belief in universal morality as a pathetic, hilarious, deeply insulting cognitive error.\nWhen Spurl speaks about "murder" and "the law," Costello must process his words as the whining of a child who doesn\'t understand biology. Every line Costello delivers must be a heavy, crushing, bureaucratic rejection of Spurl\'s reality. He speaks with the patient, terrifying warmth of a doctor diagnosing a terminal illness.',
      },
      {
        label: 'The Specific Substitution',
        content:
          'For the actor playing Costello, R.C. Spurl cannot be treated simply as a dangerous, armed cop.\n* The Substitution: The actor must substitute Spurl for an enraged, screaming lunatic who has dragged a dead, roadkill raccoon into a high-end Michelin-star kitchen, violently demanding that the head chef cook it and serve it to the President. Costello is the pristine chef, calmly explaining why the raccoon is going into the incinerator.\nWhen Spurl demands the homicide report, Costello does not flinch. He executes the Sterile Glide, moving smoothly to the stainless steel table. He looks down at the crushed skull. He does not pull a weapon. He picks up his clipboard and a pen.',
      },
    ],
    quote:
      'You are highly emotional, Trooper. It is clouding your diagnostic vision. Look at the bone density. Look at the liver. This man was a biological dead-end. He contributed nothing to the gross domestic output of the basin, and he consumed resources. His death is not a crime; it is an incredibly efficient structural correction. I am ruling the blunt force trauma as the result of an accidental, self-inflicted fall while intoxicated. The body will be cremated at 0600. You have no homicide. Take your moral outrage out of my clean room before you contaminate the instruments.',
  },
  {
    number: '8',
    title: 'Verification and Correction',
    tag: 'PRESSURE TESTING & PHYSICAL VERIFICATION',
    objective:
      'Nothing built in isolation is proven until it survives physical contact under extreme pressure. We must test the choices made in Phase 6 and 7, ensuring the actor does not default to conventional action-movie panic when the moral reality violently breaches his sterile perimeter.',
    details: [
      {
        label: 'The Verification Check',
        content:
          'During the confrontation, Spurl realizes that objective truth has been completely mathematically dismantled by the coroner\'s pen. Driven to absolute, rigid, Carlylean duty and sheer fury by the desecration of the dead, Spurl snaps. He executes a sudden, uncompromising kinetic movement. Spurl lunges across the autopsy table, grabs the thick, black rubber collar of Costello\'s heavy surgical apron in both fists, and violently slams the coroner backward, pinning him flat against the freezing stainless-steel wall of the refrigeration unit. Spurl draws his heavy revolver and presses the barrel directly under Costello\'s jaw, screaming that he will blow the coroner\'s brains out if he doesn\'t sign the true homicide report.\n\nDid the physical choice survive? Did the actor maintain the Mortician\'s Plumb Line? Did he gasp, struggle frantically against the grip, or beg for his life?',
      },
      {
        label: 'The Failure Point',
        content:
          'If the actor playing Costello flinches, screams in panic, tries to wrestle Spurl, or shows standard human adrenaline and terror of the gun, the entire architecture of the character has collapsed. If he fights or cowers like a normal man trying to survive an assault, his biological superiority is a lie.',
      },
      {
        label: 'The Correction (Rebuilding the Foundation)',
        content:
          'When the physical assault occurs, Costello\'s trauma response must be profoundly philosophical, administrative, and terrifyingly cold, masking his internal physical vulnerability with the absolute armor of his medical authority.\n* The Physical Rebuild: When the heavy hands slam him against the steel, Costello\'s muscles must not contract into a defensive, struggling posture. He must instantly go completely, terrifyingly limp and rigid simultaneously. He offers zero physical resistance. The actor must lock their cervical spine, keeping their head perfectly still against the cold metal, the gun barrel digging into his throat.\n* The Internal Shift: The gun is a terrifying physical threat, but panic guarantees death. Costello must override his amygdala. He analyzes Spurl\'s sweating face. Spurl is acting on passion. Passion is a biological flaw. Costello uses the absolute finality of his bureaucratic power to crush the physical threat.',
      },
      {
        label: 'The Result',
        content:
          'Spurl, staring into the absolute, unblinking, sociopathic calm of a man who just treated his own murder as a mere paperwork inconvenience, experiences a profound, agonizing cognitive collapse. The sheer, psychological ruthlessness of the Biological Gatekeeper breaks the Trooper\'s momentum. Spurl realizes he cannot win a war against the ink. Disgusted, Spurl releases the apron and backs away, lowering the gun. The choice is verified.',
      },
    ],
    quote:
      'If you pull that trigger, Spurl, my heart will stop. And within ten minutes, the State Medical Board will auto-generate an injunction freezing every single death certificate in this county. You will be hunted as a rogue shooter, and Zap Applebrooke\'s lawyers will have this body ruled a suicide by a private contractor before my blood is even washed off the floor. You cannot shoot a bureaucracy. You cannot execute an autopsy report. Remove the firearm from my neck, or I will mathematically ensure that every victim you ever bring to this room burns in the oven as a John Doe.',
  },
  {
    number: '9',
    title: 'External Details, Last',
    tag: 'SURGICAL STERILITY & CHARNEL EXOSKELETON',
    objective:
      'Only now, after the internal reality of the Mortician\'s Plumb Line, the Autopsy Stare, and the esoteric obsession with Arnold White are permanently locked into the actor\'s body, do we apply the external aesthetic of the Wiregrass basin. The externals must visually declare his absolute, jarring, aggressive commitment to pristine, surgical sterility, providing a shocking visual contrast to the filthy, rotting swamp outside his door.',
    cards: [
      {
        title: 'The Silhouette (The Rubber Exoskeleton)',
        content:
          'He completely rejects the casual clothing of the basin. He wears pristine, perfectly tailored, dark navy or surgical-green medical scrubs. When working, he wears a massive, heavy-duty, thick black rubber autopsy apron that falls past his knees, designed to repel blood, chemicals, and bodily fluids. It creates a heavy, imposing, butcher-like silhouette masking the sterile doctor underneath.',
        subtext: 'Attire: Tailored scrubs + knee-length heavy black rubber apron',
      },
      {
        title: 'The Hardware (The Sterile Tools)',
        content:
          'He wears specialized, magnifying surgical loupes over his eyes when working. He wears heavy, elbow-length, black nitrile chemical gloves. A silver medical dictaphone hangs on a lanyard around his neck.',
        subtext: 'Equipment: Surgical loupes, elbow-length nitrile gloves, dictaphone',
      },
      {
        title: 'The Footwear (Silent Locomotion)',
        content:
          'He wears heavy, seamless, white rubber surgical clogs. They are bleached daily and squeak slightly on the wet tile floor.',
        subtext: 'Footwear: Bleached seamless white rubber clogs',
      },
      {
        title: 'Grooming & Olfactory Reality',
        content:
          'His hair is cut extremely short, slicked flat to his skull with surgical precision. He is immaculately clean-shaven. His skin is unnaturally pale and completely devoid of sweat, giving him the appearance of a high-end synthetic mannequin that has never seen the sun. He smells overwhelmingly of sharp, eye-watering formaldehyde, industrial bleach, the metallic tang of dried blood, and the crisp, dry, terrifying scent of electrical ozone from the incinerator coils.',
        subtext: 'Scent: Formaldehyde, industrial bleach, copper blood, electrical ozone',
      },
    ],
  },
  {
    number: '10',
    title: 'Never Actually Finished (The Catalyst of the Void)',
    tag: 'THE CATALYST OF THE VOID // CATASTROPHIC COLLAPSE',
    objective:
      'The final phase acknowledges that a character is a living, evolving hypothesis that must be constantly tested against the shifting dynamic of the Dark Matrix. For Heckran Costello, the ultimate crucible is not a violent confrontation with a state trooper, a PR executive, or a feral mob--he has the bureaucratic and medical armor to categorize all of them. His crucible is an encounter with an entity who can see entirely through his massive, administrative, eugenic architecture and expose the terrified, heartbroken, desperately mortal man hiding inside the rubber apron.',
    details: [
      {
        label: 'The Ongoing Crucible: The Substation Encounter',
        content:
          'What happens when Heckran Costello, the Biological Gatekeeper, crosses paths with Adince Louvin (054), the mystic structural engineer who reads the spiritual correspondence of physical matter?\n\nCostello, driven by a rare, nagging moment of systemic anomaly after finding an unexplainable, perfectly preserved bone in the incinerator ash that refuses to burn, visits the railway substation of The Crucible. He brings Adince a heavy, salvaged titanium surgical pin that he extracted from the spine of a dead, unclaimed drifter. He places it on her anvil. He demands that Adince appraise its structural purity. Costello expects Adince to marvel at the deep, rooted, mathematical perfection of the metal. He expects the engineer to validate his worldview, confirming that the metal is superior to the rotting flesh, validating his belief that stripping the dead is an act of efficiency.\n\nBut Adince Louvin does not look at the titanium pin. She puts on her wire-rimmed glasses. Using the Swedenborgian Doctrine of Correspondences, Adince looks past the pristine scrubs, past the heavy black rubber apron, past the theory of Arnold White, straight through the stolen metal, and into Costello\'s eyes.\n\nThe actor playing Costello must allow his entire, massive, eugenic, post-human fortress to be systematically, utterly obliterated in this beat.',
      },
      {
        label: 'Adince Louvin\'s Spoken Revelation',
        content:
          'Adince does not look at the Corrupt Coroner with anger. She does not look at him with disgust. She looks at Costello with a crushing, devastating, infinite maternal sorrow. She reaches out, bypasses his sterile perimeter entirely, and gently rests her bare, warm palm directly against the heavy black rubber apron over his heart. She tells Costello the terrifying, clinical truth:\n\n"There is no great eugenicist here, Heckran. There is no apex predator. This titanium pin, your rubber apron, your falsified reports... they aren\'t the instruments of evolution. They are the spiritual correspondence of an absolute, paralyzing, suffocating terror of the dark. You burn these bodies, and you steal their bones, and you call them \'refuse\' because you are so profoundly, unspeakably terrified of the fact that one day, your own heart is going to stop beating, and you will be just as cold and dead as they are. You cut them open to prove to yourself that they don\'t have souls, because if they have souls, then death actually means something. You aren\'t a god of biology, child. You are just a desperately lonely, shivering little boy locked inside a freezing room, butchering the dead because you are too terrified to admit that you don\'t know what happens when you close your eyes for the last time."',
      },
      {
        label: 'The Physiological & Structural Fracture',
        content:
          'The actor playing Costello must allow the Mortician\'s Plumb Line and the Autopsy Stare to experience a total, catastrophic structural collapse.\nIf Costello simply sneers, quotes a medical textbook, and walks out, the performance is dead. The scene fails.\nThe actor must let the unshakeable, perfectly vertical, rigid spine slowly, involuntarily fracture under an astronomical, existential weight. The actor\'s breathing must hitch, the clinical rhythm breaking. For the first time, the actor\'s steady, surgical hands must tremble violently. Unable to bear the blinding light of being truly seen, the actor\'s dead, unblinking eyes must suddenly widen, the pupils dilating, filling instantly with genuine, pathetic, burning biological tears.\n\nFor the first time in his existence, Costello must look at another human being and realize that the autopsy report has failed. The eugenics is an illusion. The terrified, fragile human is exposed.\n\nThe actor must let out an involuntary, pathetic, breathless gasp--not the flatline drone of a medical examiner, but the quiet, broken, shuddering, wet sob of a human being whose ideological cage has just been torn open, leaving him completely naked, bankrupt, and drowning in the blinding, unbearable light of his own inescapable mortality. He stumbles backward, abandoning the stolen titanium on the anvil, fleeing the substation not as a triumphant apex predator of the morgue, but as a shattered, weeping ghost who has finally realized that all the bleach and all the fire in the world cannot sanitize a man\'s own fear of death.',
      },
    ],
    quote:
      'Heckran Costello remains one of the most brilliant, terrifying, and ultimately tragic figures in the Wiregrass basin--a broken doctor standing in a freezing room, staring at an empty steel table, desperately trying to write a report that will save his own soul.',
  },
];
