export const dossiers = [
  {
    id: 'sec_1',
    unit: 'UNIT 001',
    session: 'SESSION DB-001',
    title: 'INTRODUCTION',
    japaneseTitle: 'INTRODUCTION',
    fileRef: 'FILE_REF: SEC_1',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      'If you want to step into the shadows as a secret agent, the tabletop roleplaying world offers a fantastic spread of options. Depending on whether you prefer cinematic gadgets, gritty realism, high-complexity tradecraft, or supernatural conspiracies, these stand out as the absolute best espionage TTRPG systems:',
    col1Number: '1',
    col1Italic: '### Cinematic & Classic Espionage',
    col1Text:
      'Top Secret: New World Order streamlines classic espionage by focusing on **modern tradecraft, vehicle chases, and tense negotiations** without getting bogged down in over-complicated rules.',
    col1TextExtra:
      '* **System:** Reflex System (uses various polyhedral dice attributes)',
    col1Notice:
      '* **Best For:** Classic James Bond or Mission: Impossible style modern spy action.',
    col2Text1:
      '* **Key Feature:** Designed by Merle M. Rasmussen (the creator of the original 1980 *Top Secret*), this version acts as a great modern entry point that perfectly captures the "agent vs. shadowy organization" dynamic.',
    col2Text2: '### Gritty & Supernatural Conspiracies',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3:
      "Night's Black Agents perfectly blends **Jason Bourne-style tactical espionage** with a thrilling, deeply customizable **underground vampire conspiracy**.",
    col3Text1:
      '* **System:** GUMSHOE Engine (focuses on investigative clues over binary pass/fail skill checks)',
    col3Text2:
      '* **Best For:** Gritty, high-octane thriller operations paired with procedural investigation.',
    col3Text3:
      '* **Key Feature:** It features incredibly robust mechanics for **building complex conspiracy networks** (the Con\u30dd\u30fc\u30cd\u30f3\u30c8/Conspiracy Pyramid) and running fast-paced, fluid chase scenes. Delta Green casts you as a **covert federal agent** fighting an illegal, highly classified backroom war to cover up **cosmic, reality-shattering horrors**. * **System:** D100 / Percentile (highly lethal and realistic modern tactical system) * **Best For:** Psychological dread, institutional bureaucracy, and dark, high-stakes tradecraft. * **Key Feature:** Incredible, stress-inducing **Sanity and Bonds mechanics** that track exactly how your secret double life is destroying your agent\u2019s personal life and mental stability. ### Which One Should You Choose? * If you want a **pure, modern-day spy thriller** with classic tradecraft and car chases, grab **Top Secret: New World Order**. * If you want to feel like an elite, burned asset pulling off high-tech heists and **unraveling massive shadow organizations**, go with **Night\'s Black Agents**. * If you prefer a **bleak, hyper-realistic bureaucratic thriller** where you raid anomalous sites and scrub the digital footprints to keep the public safe, choose **Delta Green**. If you\'d like, I can drill down into the specific mechanics of one of these systems\u2014such as how they handle high-tech gadgets, tactical combat, or stealth tracking. Which style of spy operation sounds closest to the game you want to run? Because "fractions" and "factions" are frequently used interchangeably in gaming discussions due to autocorrect and typos\u2014and because both represent profound, foundational pillars of game design\u2014this comprehensive overview will exhaustively explore both. Whether you are looking at the literal mathematical mechanics (fractions) that power simulationist engines, or the sociopolitical organizations (factions) that drive narrative world-building, both concepts serve the exact same purpose in roleplaying games: they replace binary, flat systems with nuance, depth, and realism.',
  },
  {
    id: 'sec_2',
    unit: 'UNIT 002',
    session: 'SESSION DB-001',
    title: 'Part I: The Concept of Fractions (Mathematical Mechanics)',
    japaneseTitle: 'PART I: THE CONCEPT OF FRACTIONS (MATHEMATICAL MECHANICS)',
    fileRef: 'FILE_REF: SEC_2',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      'Underneath the narrative layer of any tabletop roleplaying game (TTRPG) or computer roleplaying game (CRPG) lies a physics engine governed by mathematics. While modern game design often favors whole integers (like rolling a d20 and adding 3) to reduce cognitive load on the player, fractional mathematics are the secret engine of high-complexity simulation, game balance, and progression.',
    col1Number: '2',
    col1Italic: '### Fractional Progression and Character Growth',
    col1Text:
      'In traditional class-based TTRPGs, character progression is expressed in whole numbers. However, over long campaigns, strict integer-based progression creates massive mathematical anomalies, particularly when a player chooses to multiclass.',
    col1TextExtra:
      'The most famous example of this is the "Dead Level" anomaly in early editions of *Dungeons & Dragons*. If a specific class has a "poor" Base Attack Bonus (BAB) progression, a character gains +0 to their attacks at 1st level. If a player creates a character who takes one level in three different "poor" BAB classes, their total BAB is +0, despite being a 3rd-level character with plenty of combat experience.',
    col1Notice:
      'To solve this, crunchy systems introduce **Fractional Progression**. Popularized in the *D&D 3.5 Unearthed Arcana* rulebook, fractional progression assigns a hidden decimal to every level. A class with a "poor" combat progression does not actually grant +0; it grants +0.5.',
    col2Text1:
      "The game calculates the character's true competency using this formula:",
    col2Text2:
      '$$BAB_{total} = \\lfloor \\sum_{i=1}^{n} (Level_{i} \\times Base_{i}) \\rfloor$$',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3:
      "By tracking the fractions behind the scenes, the character achieves a +1 bonus at 2nd level, ensuring mathematical equity and preventing the game's math from breaking down under the weight of character customization. Similar fractional point systems appear in classless TTRPGs like *GURPS*, where players can invest half-points into skills to represent amateur knowledge.",
    col3Text1: '### Fractional Time Economies and Simulation',
    col3Text2:
      'High-crunch TTRPGs prioritize simulationist realism over fast-paced abstraction. In reality, actions do not happen in neat, turn-based 6-second rounds; they happen in fractions of a second.',
    col3Text3:
      'Systems designed for extreme tactical realism, such as *Phoenix Command*, track time in "impulses"\u2014literal fractions of a second. To calculate movement speed, the trajectory of a bullet, or the physical reaction time of a combatant, players must calculate fractional time values against physical velocity. If a character is sprinting and someone fires a weapon, the game requires calculating exactly what fraction of the sprint was completed in the 0.25 seconds it took the bullet to travel downrange. What TTRPGs do manually with complex charts, CRPGs do natively under the hood using floating-point mathematics. In Action RPGs (like *Path of Exile* or *Diablo*), attack speed is fundamentally fractional. | Concept | TTRPG Execution | CRPG Execution | | --- | --- | --- | | **Time Scaling** | Discrete phases or impulses | Frame-data and floating-point seconds | | **Action Speed** | Additive action points | Cooldown reduction multipliers | | **Movement** | Grid squares per turn | Fractional units per millisecond | If a sword swing takes 20 frames at 60 frames-per-second, the action takes exactly 0.33 seconds. When a player equips an item granting 15% Cooldown Reduction (CDR), the game applies a fractional multiplier to these baseline speeds. Without fractional math, CRPG action economies would be impossibly rigid, unable to support the micro-optimizations that define the genre. ### Degrees of Success and Fractional Probability Percentile-based TTRPGs (often called d100 systems) natively operate on fractions of 100, allowing for elegant scaling of difficulty without requiring the Game Master to apply arbitrary negative modifiers to a dice roll. In systems like *Call of Cthulhu* (which uses the Basic Role-Playing engine), your skill represents a flat percentage. Instead of applying a -20 penalty to a roll because a task is difficult, the system asks the player to roll a fraction of their own skill. * **Standard Success:** Rolling under your total skill value. * **Hard Success:** Rolling under half of your skill value. * **Extreme Success:** Rolling under one-fifth of your skill value. This use of fractions scales beautifully because it inherently respects the character\'s baseline competency. A master investigator with a 90% skill has an 18% chance of achieving an Extreme success. A novice with a 30% skill has only a 6% chance. The fraction mathematically ensures that the gap between novices and masters widens appropriately as tasks become more difficult. ### Fractional Damage Mitigation and Scaling Curves In game design, linear integer scaling inevitably leads to broken game states. If 1 point of armor blocks exactly 1 point of incoming damage, a character who acquires 100 armor becomes entirely invincible to any attack dealing 99 damage or less. To solve this, developers use fractional mitigation curves. CRPGs like *World of Warcraft* or *Fallout* rely heavily on asymptotic armor formulas. These formulas use fractional division to ensure that armor has diminishing returns, preventing a player from ever reaching mathematical invincibility. A standard CRPG mitigation curve looks like this: $$Mitigation = \\frac{Armor}{Armor + K}$$ *(Where $K$ is a constant scaling factor, usually based on the attacker\'s level).* Because of this fractional equation, the first 50 points of armor might reduce incoming damage by 30%, but the next 50 points might only add an additional 15% reduction. In TTRPGs, calculating diminishing returns at the table is too slow, so fractional mitigation usually takes the blunt form of Resistance (taking half damage). The rounding rule here\u2014specifically, whether the system requires you to round fractions up or down\u2014drastically impacts survivability. In *Dungeons & Dragons 5th Edition*, fractions are always rounded down. Taking 7 points of resisted damage results in 3 actual damage taken. While this missing fraction of a point seems negligible at high levels, it massively shifts the survival odds during low-level encounters.',
  },
  {
    id: 'sec_3',
    unit: 'UNIT 003',
    session: 'SESSION DB-001',
    title: 'Part II: The Concept of Factions (Sociopolitical Mechanics)',
    japaneseTitle:
      'PART II: THE CONCEPT OF FACTIONS (SOCIOPOLITICAL MECHANICS)',
    fileRef: 'FILE_REF: SEC_3',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      'Moving from the mathematical layer to the narrative layer, a "Faction" is a distinct sociopolitical group within a game world that possesses its own goals, resources, aesthetics, and ideologies. Factions are the primary tool game designers use to transform a static world into a dynamic, reactive ecosystem.',
    col1Number: '3',
    col1Italic: '### The Faction Ecosystem and Reputation Tracking',
    col1Text:
      'The core of any faction system is the mechanical relationship between the player and the group, traditionally tracked via a numerical Reputation value.',
    col1TextExtra:
      'Early CRPGs utilized linear reputation tracks\u2014a single slider moving from Hated, through Neutral, up to Exalted. However, this failed to capture the complexity of real-world politics, where a person can be simultaneously famous and feared.',
    col1Notice:
      '*Fallout: New Vegas* revolutionized this by introducing a dual-axis reputation system. The game tracks "Fame" and "Infamy" as entirely independent variables. You can gain Fame by protecting a faction\'s citizens, but simultaneously gain Infamy by secretly stealing their supplies or assassinating a corrupt leader. This results in complex, nuanced reputation states; maxing out both meters doesn\'t average out to "Neutral," it results in a "Wild Child" status, where the faction views the player as an unpredictable, dangerous rogue who is nonetheless vital to their survival.',
    col2Text1: '### Tier, Hold, and Fractional Faction Clocks',
    col2Text2:
      'In tabletop gaming, managing a breathing faction ecosystem off-screen can easily overwhelm a Game Master. The critically acclaimed TTRPG *Blades in the Dark* codified factions into an elegant, highly playable subsystem that actually relies on visual fractions.',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3:
      'In this system, every faction in the city has a **Tier** (representing their overarching power level, from 1 to 4) and **Hold** (representing their grip on that specific tier, rated as Weak or Strong).',
    col3Text1:
      'More importantly, faction goals are tracked using "Clocks"\u2014circles drawn on paper divided into fractions (usually 4, 6, or 8 segments). As factions take actions off-screen between sessions, the GM fills in fractions of the clock. When a clock reaches full capacity, the faction achieves its goal\u2014whether that is absorbing a rival gang, bribing the city watch, or discovering the player characters\' hidden base. This fractional tracking mechanism creates a ticking-clock tension that makes the world feel incredibly alive without requiring heavy simulationist spreadsheets.',
    col3Text2: '### Mutually Exclusive Allegiances and Branching Narratives',
    col3Text3:
      'The most memorable faction systems are those that force the player into mutually exclusive choices. If a player can simply become the leader of every faction in the game (a common critique of *The Elder Scrolls V: Skyrim*), the factions lose their narrative weight. In *Planescape: Torment*, the factions of the central city of Sigil (such as the Dustmen, the Sensates, and the Godsmen) represent deep philosophical ideologies rather than just military power. The Dustmen believe life is a purgatory and seek true death; the Sensates believe the multiverse can only be understood by experiencing every possible sensation. Joining one dictates how the player interacts with the fundamental nature of the multiverse, and completely locks them out of rival philosophies. Similarly, in *The Elder Scrolls III: Morrowind*, joining certain Great Houses permanently locks the player out of the others. This enforces the reality that resources, political favors, and trust are finite. It gives player agency real teeth and ensures that subsequent playthroughs offer entirely different narrative experiences. ### Faction Economies and Dynamic World States The most advanced implementation of factions occurs when they are deeply integrated into the game\'s physical map and macro-economy. In the sci-fi TTRPG *Stars Without Number*, the "Faction Turn" is an entirely separate minigame that the Game Master plays by themselves between sessions. Factions spend "Wealth" (their economic currency) to move "Assets" (military units, corporate spies, smuggling rings, political agitators) across a vast hexagonal star map, attacking one another and seizing territory. When the players arrive at the table for their next session, they find that planetary borders have been redrawn, local economies have crashed, and new laws have been enacted based on the outcome of these off-screen factional wars. The players are no longer the sole engine of the plot; they are navigating an active, shifting geopolitical landscape. ### Conclusion Whether you are tracking the fractional arc of a ballistic projectile in a high-crunch TTRPG, or navigating the complex, dual-axis reputation web of political factions in a CRPG, the underlying philosophy is identical. By breaking away from simple binaries\u2014success or failure, friend or enemy, whole numbers or zero\u2014game designers create vast, immersive worlds capable of simulating the infinite complexity of reality. To build a faction system that feels like a breathing, reactive ecosystem rather than a static backdrop, game designers rely on three distinct structural pillars. These pillars govern how players make choices, how the game tracks off-screen progression, and how the world simulates change. Here is an exhaustive, granular breakdown of how these three concepts operate under the hood in both tabletop roleplaying games (TTRPGs) and computer roleplaying games (CRPGs).',
  },
  {
    id: 'sec_4',
    unit: 'UNIT 004',
    session: 'SESSION DB-001',
    title: 'Pillar I: Mutually Exclusive Allegiances and Branching Narratives',
    japaneseTitle:
      'PILLAR I: MUTUALLY EXCLUSIVE ALLEGIANCES AND BRANCHING NARRATIVES',
    fileRef: 'FILE_REF: SEC_4',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      'At its core, a faction system is a mechanism for delivering consequence. If a player can join the Thieves Guild, the Assassins Guild, the Mage Academy, and the City Watch simultaneously, those organizations lose their narrative weight. Mutually exclusive allegiances enforce **opportunity cost**\u2014the idea that choosing one path permanently closes another.',
    col1Number: '4',
    col1Italic: '### The Philosophy of Ideological Friction',
    col1Text:
      'In superior game design, mutually exclusive allegiances are not arbitrary gates; they are rooted in ideological friction. Factions must want fundamentally incompatible things.',
    col1TextExtra:
      'If Faction A wants to build a dam to power a city, and Faction B wants to destroy the dam to preserve the river ecosystem, the player cannot align with both. When the player sides with Faction A, they are not just gaining a quest line; they are making a definitive statement about what kind of world their character wants to live in. This friction generates immediate narrative heat and ensures the player feels the weight of their agency.',
    col1Notice: '### Architecture in CRPGs: State Machines and Flags',
    col2Text1:
      'In CRPGs, mutually exclusive allegiances are managed through complex database architecture, primarily using boolean flags and state machines.',
    col2Text2:
      'When a player interacts with a faction, the game engine tracks their allegiance state. A simple binary structure might look like this:',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3: '* `State 0`: Unaffiliated/Unknown',
    col3Text1: '* `State 1`: Allied',
    col3Text2: '* `State 2`: Hostile (Locked out)',
    col3Text3:
      'However, highly nuanced games like *Fallout: New Vegas* use a multi-tiered state machine. Pushing the New California Republic (NCR) quest line forward flips background flags that check against the player\'s status with Caesar\'s Legion. At a specific threshold (often called the "Point of No Return"), the game triggers a script: `If NCR_Quest_Stage >= 50, set Legion_Reputation to Hostile`. This creates a **Branching Narrative Tree**. Instead of a single trunk (the main story) with small cosmetic branches, the tree splits entirely. The final act of the game requires four entirely different sets of levels, dialogues, and enemy spawns depending on which allegiance the player locked in. This is incredibly expensive from a development standpoint, which is why true mutually exclusive branching narratives are rare in video games. ### Application in TTRPGs: Social Capital and The "Burn" In a tabletop setting, the Game Master (GM) manages this friction dynamically without code. Mutually exclusive allegiances in TTRPGs rely on "Social Capital." When players align with a crime syndicate, they spend their Social Capital to gain favors, gear, or information. The moment they use that capital against a rival syndicate, the GM applies a "Burn." The rival syndicate does not just refuse to offer quests; they actively deploy consequences. They might increase the prices at local merchants they control, hire assassins, or burn down the players\' safehouse. The narrative branch is created organically by the players\' choices, forcing them to navigate a world that is now actively hostile to them in specific sectors.',
  },
  {
    id: 'sec_5',
    unit: 'UNIT 005',
    session: 'SESSION DB-001',
    title: 'Pillar II: Tier, Hold, and Fractional Faction Clocks',
    japaneseTitle: 'PILLAR II: TIER, HOLD, AND FRACTIONAL FACTION CLOCKS',
    fileRef: 'FILE_REF: SEC_5',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      'If mutually exclusive allegiances govern *how* players interact with factions, Tier, Hold, and Clocks govern *what* the factions do when the players are not looking. Originally codified by the TTRPG *Blades in the Dark*, this mechanical framework is the gold standard for running an off-screen world without drowning in spreadsheets.',
    col1Number: '5',
    col1Italic: '### Tier: The Scale of Power',
    col1Text:
      "A faction's Tier is a discrete integer (usually 1 through 6) that represents its overarching scale, wealth, and quality of assets.",
    col1TextExtra:
      '* **Tier 1:** A street gang with rusty knives and a single damp basement.',
    col1Notice:
      '* **Tier 3:** A professional smuggling ring with custom ships and city magistrates on the payroll.',
    col2Text1: '* **Tier 6:** The Imperial Military.',
    col2Text2:
      "Tier is a mathematical anchor. When players attempt to act against a faction, the GM compares the players' Tier to the faction's Tier. If a Tier 1 crew attacks a Tier 3 faction, they suffer massive mechanical penalties (reduced effect, worse consequences) because they are mathematically outclassed. To fight a higher Tier, players must spend extreme resources, utilize total surprise, or exploit a specific weakness.",
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3: '### Hold: The Structural Integrity',
    col3Text1:
      'Tier represents power, but Hold represents the *stability* of that power. Hold is a binary state: it is either **Strong** or **Weak**.',
    col3Text2:
      'This creates a realistic buffer against instantaneous collapse. A massive Tier 4 crime syndicate cannot be destroyed in a single night.',
    col3Text3:
      '1. If a Tier 4 faction has Strong Hold, and they suffer a massive defeat, their Hold drops to Weak. They are bleeding, but still Tier 4. 2. If a Tier 4 faction has Weak Hold, and they suffer another defeat, they drop to Tier 3 (Strong Hold). They have lost territory, assets, and influence. This mechanic forces players to engage in prolonged campaigns of attrition rather than simple assassination missions. You cannot just kill the boss; you have to dismantle the infrastructure to reduce their Hold. ### Fractional Faction Clocks: The Engine of Change To track long-term goals for both players and factions, the system uses visual Clocks\u2014circles divided into fractional segments (4, 6, 8, 10, or 12). Clocks are the ultimate tool for pacing and cognitive offloading. Instead of the GM trying to remember the exact status of a shadow war across the city, they draw a clock. **Types of Clocks:** * **Progress Clocks:** A 6-segment clock labeled "The City Watch Discovers the Hidden Base." Every time the players make a loud mistake or fail a stealth roll, the GM fills in one fraction of the clock. When the 6th segment is filled, the door is kicked down. * **Racing Clocks:** Two clocks drawn side-by-side. "Assassins Breach the Safehouse" (6 segments) vs. "Players Crack the Safe" (4 segments). Every action dynamically fills segments on one or both clocks, creating intense, measurable tension. * **Tug-of-War Clocks:** A single clock used for opposed factions. The Red Sashes want to take the docks (fills clockwise). The Lampblacks want to defend it (erases clockwise progress). Clocks transform abstract narrative threats into visible, fractional, mathematical realities. They allow the world to progress independently of the players; between sessions, the GM can roll dice for the NPC factions, filling in their goal clocks and advancing the timeline of the world.',
  },
  {
    id: 'sec_6',
    unit: 'UNIT 006',
    session: 'SESSION DB-001',
    title: 'Pillar III: Faction Economies and Dynamic World States',
    japaneseTitle: 'PILLAR III: FACTION ECONOMIES AND DYNAMIC WORLD STATES',
    fileRef: 'FILE_REF: SEC_6',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      'The final pillar is the macro-simulation. How do factions interact with each other and the physical map of the game world? This is where narrative gives way to strict resource management, logistics, and dynamic state generation.',
    col1Number: '6',
    col1Italic: '### The TTRPG Faction Turn (*Stars Without Number*)',
    col1Text:
      'In Kevin Crawford\'s *Stars Without Number*, the world map is a hexagonal grid of planets. Between player sessions, the GM plays an entirely separate board game called the "Faction Turn."',
    col1TextExtra:
      'Every faction has a bank account of "FacCreds" (Faction Credits), representing their economic output. Factions use this economy to purchase **Assets**. Assets are discrete mechanical units\u2014such as *Security Thugs*, *Smuggling Fleets*, *Propaganda Broadcasters*, or *Orbital Strike Platforms*.',
    col1Notice: 'Each Asset has specific stats:',
    col2Text1:
      '* **Hit Points:** How much damage it can take before being destroyed.',
    col2Text2: '* **Attack Rating:** A dice pool used to attack rival Assets.',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3:
      '* **Upkeep:** The fractional cost required to maintain the Asset each turn.',
    col3Text1:
      "During the Faction Turn, the GM moves these Assets across the hex map. A planetary government might move a *Customs Frigate* Asset to a trade route to intercept a pirate coalition's *Smuggling Fleet*. The GM rolls the attacks, applies damage, and pays the upkeep.",
    col3Text2:
      'When the players arrive for their next session, the GM translates this math into narrative. "You exit hyperspace, but the pirate station you were planning to visit is gone. A planetary cruiser is holding position over the wreckage." The players did not cause this; the simulated economy did. The world is a dynamic, living machine.',
    col3Text3:
      '### CRPG Execution: A-Life and Simulation Architectures In video games, this concept is known as a dynamic world state, famously pioneered by games like *S.T.A.L.K.E.R.* (with its A-Life system) and *Mount & Blade*. Instead of enemies waiting in a room for the player to open the door (a static state), the game spawns autonomous agents governed by a simulated economy. In *Mount & Blade*, every faction controls castles and villages. Villages produce raw goods (wheat, iron). Caravans spawn and physically carry those goods across the map to cities. Cities use those goods to generate wealth and craft armor. Faction lords use that wealth to recruit soldiers and buy that armor. If a player decides to raid a village and burn its wheat, they are not just completing a quest; they are injecting a massive disruption into the faction economy. 1. The village produces no wheat. 2. The caravan carries nothing. 3. The city starves and generates no tax revenue. 4. The lord cannot afford to pay their garrison. 5. The castle falls to a rival faction. This is a true **Dynamic World State**. The narrative is completely emergent, born entirely from the fractional mathematics of the simulated economy colliding with player action. ### The Abstraction Layer and Cascading Failures The greatest challenge in designing faction economies\u2014whether on a tabletop or in code\u2014is managing the abstraction layer. If the simulation is too detailed, it requires too much processing power (or GM prep time) and risks a "cascading failure." A cascading failure occurs when a minor imbalance in the math spirals out of control. If a TTRPG faction accidentally generates slightly more FacCreds than its rivals, the compound interest of that advantage will cause them to conquer the entire hex map in ten turns, ruining the game setting. In a CRPG, a predator AI might hunt the prey AI to total extinction, leaving the world completely empty. To prevent this, designers implement **Friction Mechanics**. In TTRPGs, higher Tier factions require exponentially more resources to maintain their Hold, naturally capping their growth. In CRPGs, AI lords are programmed with rubber-banding logic\u2014if they grow too large, their vassals become disloyal, simulating political rot and fracturing the empire from within to maintain the ecosystem\'s balance. While *Blades in the Dark*, *Fallout: New Vegas*, and *Stars Without Number* are widely considered the masterclasses that codified these pillars, there are a few other **world-class examples** that push these concepts to absolute extremes. These games don\'t just use factions as flavor; they treat factions as living entities or mechanical playgrounds. Here are the definitive, world-class mechanical systems that take those three pillars to the next level:',
  },
  {
    id: 'sec_7',
    unit: 'UNIT 007',
    session: 'SESSION DB-001',
    title: '1. Radical Ideology and the Tyranny of Choice',
    japaneseTitle: '1. RADICAL IDEOLOGY AND THE TYRANNY OF CHOICE',
    fileRef: 'FILE_REF: SEC_7',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary: '*Expanding on Mutually Exclusive Allegiances*',
    col1Number: '7',
    col1Italic:
      '### *Tyranny* (CRPG) \u2013 The Dual-Axis "Fear vs. Loyalty" Engine',
    col1Text:
      'Obsidian Entertainment\u2019s *Tyranny* is arguably the most complex execution of branching faction narratives in video game history. You play as a Fatebinder\u2014a high-ranking judge and executioner for an all-conquering evil overlord. You are forced to arbitrate a bitter war between two rival evil factions: the disciplined, fascist Disfavored and the chaotic, conscripted Scarlet Chorus.',
    col1TextExtra:
      '* **The Nuance:** Most games offer a single reputation bar (Good to Bad). *Tyranny* tracks **Loyalty** and **Fear** on entirely separate, non-canceling axes for every faction *and* every companion.',
    col1Notice:
      "* **The Consequence:** Siding with a faction doesn't just unlock quests; how you interact with them completely alters your mechanical build. If a faction fears you deeply, you unlock terrifying, tyrannical combat abilities and dynamic dialogue paths born from their terror. If they are loyal, you unlock cooperative, synergetic abilities. The narrative branches four completely different ways by the end of Act I, rewriting the map based entirely on how you balanced their terror against their respect.",
    col2Text1:
      '### *Age of Decadence* (CRPG) \u2013 Total Structural Exclusivity',
    col2Text2:
      "In this low-magic, post-apocalyptic Roman fantasy RPG, mutually exclusive allegiances are absolute. If you choose to play as an assassin for the Guild of Assassins, you don't just get a different flavor of text; you experience an entirely different slice of the overarching plot. Siding with a noble house completely cuts you off from the merchant guilds, fundamentally altering who lives, who dies, and which cities are left standing. It treats factions with ruthless realistic friction\u2014if you betray a faction, they do not give you a second chance; you are hunted to the absolute edge of the map.",
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3: '',
    col3Text1: '',
    col3Text2: '',
    col3Text3: '',
  },
  {
    id: 'sec_8',
    unit: 'UNIT 008',
    session: 'SESSION DB-001',
    title: '2. The Faction as a Living Character',
    japaneseTitle: '2. THE FACTION AS A LIVING CHARACTER',
    fileRef: 'FILE_REF: SEC_8',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary: '*Expanding on Tier, Hold, and Clocks*',
    col1Number: '8',
    col1Italic: '### *Reign 2e* (TTRPG) \u2013 The "Company" Mechanics',
    col1Text:
      'If *Blades in the Dark* perfected the abstract clock, Greg Stolze\u2019s *Reign* perfected the math of treating a faction exactly like a giant character sheet. In *Reign*, factions are called **Companies** (whether they are a tiny street gang, a massive religious cult, or an entire empire).',
    col1TextExtra:
      'Instead of traditional stats like Strength or Dexterity, a Company has five core attributes:',
    col1Notice: '* **Might:** Military power and physical force.',
    col2Text1: '* **Treasure:** Economic wealth and liquid assets.',
    col2Text2:
      '* **Influence:** Spies, political leverage, and information networks.',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3:
      '* **Territory:** Land mass, fortifications, and geographic footprint.',
    col3Text1: '* **Sovereignty:** Internal loyalty and cultural unity.',
    col3Text2:
      "> **The Mechanical Nuance:** When a Company wants to annex a neighborhood or bribe a senator, the GM doesn't just decide what happens narratively. The Company literally rolls its stats against the rival Company's stats. If a small cult with high *Influence* attacks a massive empire with low *Sovereignty*, they roll an asset check to seed a massive religious rebellion. It seamlessly scales down to let player actions directly add \"bonus dice\" to their chosen faction's rolls, directly tying personal character mechanics to macro-political simulation.",
    col3Text3: '',
  },
  {
    id: 'sec_9',
    unit: 'UNIT 009',
    session: 'SESSION DB-001',
    title: '3. Pure Emergence and Simulated Ecosystems',
    japaneseTitle: '3. PURE EMERGENCE AND SIMULATED ECOSYSTEMS',
    fileRef: 'FILE_REF: SEC_9',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary: '*Expanding on Faction Economies and Dynamic World States*',
    col1Number: '9',
    col1Italic:
      '### *S.T.A.L.K.E.R.: Clear Sky* & *Anomaly* (CRPG) \u2013 The A-Life Faction War',
    col1Text:
      'While *Mount & Blade* manages an economy of castles and caravans, the *S.T.A.L.K.E.R.* series (and its massive community overhaul, *Anomaly*) runs a hyper-localized tactical simulation. The radioactive "Zone" is populated by distinct factions (Duty, Freedom, Bandits, Mercenaries, Monolith) all governed by an autonomous AI system called **A-Life**.',
    col1TextExtra: '```',
    col1Notice:
      '[Faction HQ] \u2500\u2500Sends Squad\u2500\u2500> [Capture Point / Resource Hub]',
    col2Text1: '\u2502',
    col2Text2: '(Dynamic Collision)',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3: '\u25bc',
    col3Text1: '[Rival Faction Patrol / Mutants]',
    col3Text2: '```',
    col3Text3:
      "* **The Nuance:** The game does not script battles. The faction AI dynamically evaluates the map, realizes it needs a specific resource hub (like a garbage depot), generates a squad of actual stalkers with individual gear, and sends them marching across the physical terrain. * **The Consequence:** If these stalkers collide with a mutant pack or a rival faction patrol along the way, a real-time battle occurs completely independent of the player. You can walk into a valley and find it entirely littered with the bodies of an elite military squad that was wiped out three hours ago by an emergent bandit ambush. By capturing outposts or supplying an allied faction with ammo, you directly alter the simulation's algorithms, allowing them to choke out and permanently eradicate rival factions from entire sectors of the map. ### *Urban Shadows* (TTRPG) \u2013 The Political Web of Debt This Powered by the Apocalypse (PbtA) game takes a world-class approach to Urban Fantasy factions (Vampires, Werewolves, Wizards, Mortals). Instead of tracking cash or generic credits, the game's entire economy runs on **Debt**. Factions are categorized into four \"Circles\" (Mortality, Night, Power, Veil). When a player asks a favor from a vampire lord, they don't pay with gold; they give the vampire a *Debt*. That Debt is a mechanical currency. The vampire can later cash in that Debt to force the player to betray their werewolf allies. It creates a terrifyingly tight, automated web of political favors where every narrative move instantly shifts the balance of power across the entire city. No, they are not completely exhaustive. While the previous examples are the industry standards for those specific implementations, there is a second, deeper layer of world-class design. If the previous titles represent how factions operate as *strategic enemies or macro-economies*, these final three examples represent the vanguard of how factions intersect with **generational time scales, psychological mechanics, and modular game master tools.** These three final, masterclass examples push faction mechanics to their absolute structural limits.",
  },
  {
    id: 'sec_10',
    unit: 'UNIT 010',
    session: 'SESSION DB-001',
    title: '1. Generational Time Skips and Historical Evolution',
    japaneseTitle: '1. GENERATIONAL TIME SKIPS AND HISTORICAL EVOLUTION',
    fileRef: 'FILE_REF: SEC_10',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      '### *Legacy: Life Among the Ruins (2e)* (TTRPG) \u2013 The Dual-Tier "Family and Character" Sandbox',
    col1Number: '10',
    col1Italic:
      'Where games like *Blades in the Dark* track factions in real-time, *Legacy* blows the timeline completely wide open. It is designed to simulate a post-apocalyptic world across centuries.',
    col1Text: '```',
    col1TextExtra:
      '[ZOOMED OUT: THE FACTION PHASE] \u2500\u2500Age Turns\u2500\u2500> [ZOOMED IN: THE CHARACTER PHASE]',
    col1Notice:
      'Players manage "Families"                      Players create individual descendants',
    col2Text1:
      '(Treaty, Surpluses, Grand Wonders)             (Leaders, Agents, Rebels, Outsiders)',
    col2Text2: '```',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3:
      '* **The Nuance:** Each player controls two completely different character sheets: a **Family** playbook (the faction) and a **Character** playbook (an individual asset within that family). The game structure naturally alternates between these layers. You might spend 30 minutes at the macro-level managing "Treaties" (a mechanical resource tracking exactly who owes what to whom), trade surpluses, and grand architectural wonders. Then, the game "zooms in" to a traditional tabletop scene where players build temporary characters to complete a highly specific, dangerous mission.',
    col3Text1:
      "* **The Ultimate Mechanic:** The **Age Turns** move. When an era's major conflict resolves, the GM triggers a time skip of decades or centuries. Every player rolls to see how their faction weathered the ages based on their resources. Old characters die or become historical myths; new characters are born. Your new hero inherits items, relics, and systemic trauma from your previous character. The faction is the true protagonist of the game; the characters are just fleeting vectors through which the faction interacts with history.",
    col3Text2: '',
    col3Text3: '',
  },
  {
    id: 'sec_11',
    unit: 'UNIT 011',
    session: 'SESSION DB-001',
    title: '2. Institutional Feudalism and Familial Succession',
    japaneseTitle: '2. INSTITUTIONAL FEUDALISM AND FAMILIAL SUCCESSION',
    fileRef: 'FILE_REF: SEC_11',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      '### *King Arthur Pendragon* (TTRPG) \u2013 The Winter Phase Economy',
    col1Number: '11',
    col1Italic:
      '*Pendragon* is the undisputed grandfather of generational storytelling in tabletop gaming. It forces players into the strict, rigid constraints of feudal vassalage, tracking a campaign over eighty in-game years.',
    col1Text:
      '* **The Nuance:** The game operates on a mandatory structural loop: you play one grand adventure per in-game year. Once the adventuring season ends, the game shifts entirely into the **Winter Phase**\u2014a massive, mechanical accounting subsystem that simulates the passage of time.',
    col1TextExtra:
      '* **The Consequence:** During the Winter Phase, you do not roll to fight knights; you roll for **Estate Management, Harvest Weather, Marriage, Childbirth, and Child Survival**. You check to see if your favorite horse survives the winter chill. More importantly, your faction is your family lineage. Because the game is brutally lethal and your character physically ages, falls ill, and dies, you *must* secure a legal heir. If your knight dies in battle without an heir, your estate reverts to the King, and your faction is permanently wiped from the map. It perfectly weaponizes institutional bureaucracy as a core survival mechanic.',
    col1Notice: '',
    col2Text1: '',
    col2Text2: '',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3: '',
    col3Text1: '',
    col3Text2: '',
    col3Text3: '',
  },
  {
    id: 'sec_12',
    unit: 'UNIT 012',
    session: 'SESSION DB-001',
    title: '3. The Pure Sandbox Toolkit for Total GM Autonomy',
    japaneseTitle: '3. THE PURE SANDBOX TOOLKIT FOR TOTAL GM AUTONOMY',
    fileRef: 'FILE_REF: SEC_12',
    clearance: 'LEVEL 3 (C-CLASS)',
    summary:
      '### *Worlds Without Number* (TTRPG) \u2013 The Mathematical Faction Sheet',
    col1Number: '12',
    col1Italic:
      'While Kevin Crawford\u2019s sci-fi game *Stars Without Number* was mentioned previously, its fantasy sister game, *Worlds Without Number*, refines this framework into the ultimate system-agnostic sandbox engine. It turns the concept of a faction into a clean, modular engine that can be dropped into literally any game world.',
    col1Text: '```',
    col1TextExtra:
      '[Faction Stats] \u2500\u2500Force / Cunning / Wealth\u2500\u2500\u25ba [Purchase Assets]',
    col1Notice: '\u2502',
    col2Text1: '(Faction Turn)',
    col2Text2: '\u25bc',
    col2Image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIAUA3siewlydtgLFWmaC4M-wGI0Bpwh13cYi2k2fQT7NOGjy85KAbmkpo8wmNITDj6YNDbifkfYzqn3yglZj_87g3rNzrAUUhqchADzXxDHVFlSv8bf9MiyKgNKpbbwV3OTGXhuc3A6WM1SDwu-6l4uQYb094XhpF-Ezk_WgC9EpUwUrbkEBa3yWfB7DKFmQYO6l6VGuUeS3xisCBsMzcY_MYaMI0V8ansQCyyILZVIVR7WHCvmEzGdMyUeEB_hfSb9yOtYoEXg',
    col2ImageAlt: 'Visual representation.',
    col2Text3: '[Resolve Conflict on Map]',
    col3Text1: '```',
    col3Text2:
      '* **The Nuance:** Factions are stripped of narrative fluff and assigned three core scores: **Force, Cunning, and Wealth**. A religious cult might have Force 2, Cunning 5, Wealth 1. A merchant guild might have Force 1, Cunning 3, Wealth 6.',
    col3Text3:
      '* **The Ultimate Mechanic:** Every asset a faction can buy has explicit, hard-coded rules for interaction. If a faction buys a *False Prophet* asset (Cunning), it can target a rival faction\'s territory to reduce their internal stability. If they buy *Mercenaries* (Force), they can physically occupy a hex on the GM\'s map. * **The Emergent Value:** Because the math is completely self-contained, the GM does not need to balance it or guide it. You play the Faction Turn as a solo minigame between sessions. The results create a completely organic, non-scripted plotline. The players aren\'t reading a story the GM wrote; they are walking through the physical fallout of a math-driven, geopolitical war that happened completely organically behind the scenes. ### The Definitive Matrix of World-Class Faction Design To see exactly how these legacy systems stack up against one another, we can map out their design philosophies side-by-side: | Game | Primary Currency | Primary Time Scale | Core Mechanical Hook | | --- | --- | --- | --- | | **Blades in the Dark** | Rep / Coin | Real-time (Missions) | Progress Clocks & Tier/Hold | | **Fallout: New Vegas** | Fame / Infamy | Real-time (Playthrough) | Dual-axis reputation matrix | | **Stars / Worlds Without Number** | Faction Credits | Monthly (Between sessions) | System-agnostic asset strategy | | **Tyranny** | Loyalty / Fear | Discrete Acts | Scripted narrative branching | | **S.T.A.L.K.E.R. (A-Life)** | Territory / Resources | Real-time (Simulation) | Autonomous AI squad deployment | | **Legacy: Life Among the Ruins** | Treaty / Surpluses | Generations / Centuries | Zoomed-out Family vs. Zoomed-in Character | | **King Arthur Pendragon** | Glory / Land Lineage | Annual (The Winter Phase) | Feudal inheritance & mandatory family survival | With these additions, you have the absolute pinnacle of faction engineering across the entire history of analog and digital roleplaying games. Every modern system that attempts to build a reactive, living world draws its DNA directly from one of these masterclasses. To showcase the sheer flexibility of fractional mechanics in roleplaying game design, we must look at how designers use mathematical ratios, division, percentages, and fractions to solve specific design problems. Here are twelve world-class examples across TTRPGs and CRPGs that demonstrate how the concept of fractions can express entirely different mechanical and thematic ideas. ### 1. Fate Core (TTRPG) \u2014 The Four-Shackles Economy of "Stress" Instead of traditional Hit Points (where tracking numbers can get tedious), *Fate* represents physical and mental endurance as a discrete, fractional ladder. * **The Fractional Idea:** Your stress track is not a pool of points you subtract from; it is a series of independent boxes valued at 1, 2, 3, and 4. When you take damage, you must check off a single box that satisfies or exceeds that fractional value of the hit. * **The Nuance:** If you take 2 stress, you check the 2-box. If you take *another* 2 stress, you can\u2019t stack them into the 2-box\u2014you must clear it by checking a higher fraction of your track (the 3 or 4-box), or take a permanent "Consequence" (an injury aspect). It turns damage mitigation into a tense, fractional allocation puzzle. ### 2. Pathfinder 2e (TTRPG) \u2014 The Three-Action Turn Economy Traditional d20 systems split a character\'s turn into rigid, non-fungible chunks (Move action, Standard action, Bonus action). *Pathfinder 2e* democratizes the turn by treating time as three identical, fractional segments. * **The Fractional Idea:** A round is a single integer ($1.0$), and every character receives exactly three actions ($\\frac{1}{3} \\times 3$). Pacing is governed entirely by how you divide this budget. * **The Nuance:** Moving costs $\\frac{1}{3}$ of your turn. Raising a shield costs $\\frac{1}{3}$. Attacking costs $\\frac{1}{3}$. However, to prevent players from simply attacking three times every turn, the system applies a fractional penalty: your second attack is at -5, and your third is at -10. It uses strict fractional division to give players complete tactical freedom while naturally keeping combat balanced. ### 3. Unknown Armies (TTRPG) \u2014 The Psychological Shock Gauges This occult-noir game discards generic mental health points in favor of five distinct "Madness Meters" (Violence, Unnatural, Helplessness, Isolation, Self). * **The Fractional Idea:** Each meter tracks mental trauma using a fractional ratio of **Hardened** vs. **Failed** notches. * **The Nuance:** As you witness horrific acts, you roll against your meter. Success means you gain a "Hardened" notch\u2014you are becoming numb to the horror, which mechanically protects you from freezing up, but fractionally erodes your ability to connect with other human beings. Fail the roll, and you gain a "Failed" notch, pushing you closer to a psychological break. It treats the human psyche not as a melting health bar, but as a shifting ratio of trauma and cold detachment. ### 4. Starfinder (TTRPG) \u2014 Starship Hex-Vector Movement Moving a character on a flat grid is simple math. Moving a multi-ton starship traveling at a fraction of the speed of light requires physics. * **The Fractional Idea:** Starship movement uses a fractional ratio of **Velocity to Turn Rate**. * **The Nuance:** A capital ship might have a speed of 8 hexes per round, but a Turn Rate of 4. This means for every fraction of their forward movement ($\\frac{1}{2}$ of their total speed, or 4 hexes), they must move in a straight line before they are physically allowed to pivot one face on the hex grid. It uses fractional intervals to brilliantly simulate momentum, inertia, and drift in a turn-based board game. ### 5. Final Fantasy Tactics (CRPG) \u2014 The "Charge Time" Speed Grid Instead of standard turn orders where everyone takes one turn per round, *FFT* uses an underlying fractional timeline powered by a stat called **Speed**. * **The Fractional Idea:** The game engine counts upward in discrete increments called "Clock Ticks." Every unit has a Charge Time (CT) bar that fills up by a fraction of their Speed stat every tick. * **The Nuance:** When a unit\'s CT reaches 100, they take their turn. An incredibly fast thief might have a speed value that allows them to hit 100 CT twice in the time it takes a slow, heavily armored knight to hit 100 CT once. Time becomes completely fluid, governed by fractional intervals. ### 6. Pillars of Eternity (CRPG) \u2014 The "Endurance vs. Health" Buffer To capture the classic fantasy feeling of exhaustion vs. permanent bodily harm, Obsidian engineered a brilliant dual-pool health system. * **The Fractional Idea:** Every character has a massive pool of **Health** and a smaller, highly volatile pool of **Endurance**, bound by a fixed fractional ratio (typically $1:4$). * **The Nuance:** When an enemy hits you, you lose points from both pools. Endurance drops fast; if it hits 0, your character knocks out cold for the rest of the fight. Health drops much slower. At the end of combat, your Endurance immediately springs back to maximum, but your lost Health remains. Your real longevity over a long dungeon crawl is determined by the slow, grinding erosion of your master Health pool. ### 7. Delta Green (TTRPG) \u2014 Lethality Rolls When a cultist fires a heavy machine gun or detonates a fragment grenade in a tactical RPG, rolling $8\\text{d}6$ damage slows the game to a crawl and creates a predictable bell-curve of results. *Delta Green* replaces large dice pools with a fractional percentile mechanic called **Lethality**. * **The Fractional Idea:** High-caliber weapons bypass traditional damage entirely, assigning a flat fractional percentage chance to kill the target instantly. * **The Nuance:** A heavy machine gun has a 20% Lethality rating. When fired, the player rolls a $\\text{d}100$. If the result falls within that lower $\\frac{1}{5}$ fraction of probability (01-20), the target is instantaneously liquidated\u2014no health tracking required. If the roll fails (21-00), the two digits of the percentile dice are added together as regular integer damage, ensuring heavy weapons remain terrifyingly lethal without bogging down the table. ### 8. GURPS (TTRPG) \u2014 Fractional Damage Multipliers by Damage Type Generic armor subtracts a flat number from incoming damage. *GURPS* takes this a step further by processing the physical properties of terminal ballistics using post-penetration fractional multipliers. * **The Fractional Idea:** Damage is broken down into precise categories: Small Piercing (`pi-`), Cutting (`cut`), and Impaling (`imp`). * **The Nuance:** If a bullet penetrates a character\'s body armor, the raw leftover damage is multiplied based on the wound type. Small piercing rounds have a fractional multiplier of $\\times 0.5$ (representing a clean through-and-through wound that misses vital organs), cutting damage scales at $\\times 1.5$, and impaling weapons deal $\\times 2.0$ damage. It injects hyper-realistic physics into combat through simple fractional scaling. ### 9. Darkest Dungeon (CRPG) \u2014 The "Death\'s Door" Asymptotic Survival Check Most roleplaying games treat 0 Health as immediate death or unconsciousness. *Darkest Dungeon* introduces a terrifying high-stakes state called "Death\'s Door." * **The Fractional Idea:** When a hero hit points reach exactly 0, they do not die. Instead, they enter a status bracket where every subsequent scratch triggers a hidden fractional survival check. * **The Nuance:** Your baseline Death\'s Door resistance might be 67%. Every time an enemy strikes a hero at 0 HP, or every time they take a tick of bleed damage, the game rolls a $\\text{d}100$. If the roll is within that $\\frac{2}{3}$ fraction, they survive, their bones creaking under the strain. If the roll lands in the fatal remaining fraction, they perish permanently. It stretches the binary boundary of life and death into a agonizing sequence of micro-gambles. ### 10. Call of Cthulhu 7e (TTRPG) \u2014 The "Bonus/Penalty" Die Ratio When a game modifier adjusts your odds of success, adding or subtracting flat integers changes the math unevenly depending on your baseline skill level. *Call of Cthulhu* elegantly alters percentile success ratios by introducing directional dice. * **The Fractional Idea:** When a situation is uniquely advantageous or dangerous, you roll your standard Tens and Ones percentile dice, but add a *second* Tens die to the pool. * **The Nuance:** If you have a Penalty Die, you must pair the Ones die with the *worst* (highest) of the two Tens dice, dramatically shrinking the mathematical fraction of winning outcomes. If you have a Bonus Die, you take the *best* (lowest) Tens die. This shifts your probability curve cleanly along a geometric slope without ever altering your actual character stats. ### 11. RuneQuest (TTRPG) \u2014 Symmetrical Hit Location Ratios In *RuneQuest*, a character\'s overall health pool is mathematically distributed across their physical body parts using strict fractional equations. * **The Fractional Idea:** Your total hit points are broken down into precise fractions assigned to individual limbs. * **The Nuance:** Each leg and arm contains exactly $\\frac{1}{3}$ of your total HP. Your abdomen contains $\\frac{1}{3} + 1$, and your chest contains a full $\\frac{2}{5}$ of your life pool. If an individual limb takes damage exceeding its specific fraction, that limb is severed or mangled, rendering it completely useless even if your character\u2019s central health pool is still intact. ### 12. Disco Elysium (CRPG) \u2014 Thoughts Cabinet Internalization In this narrative masterpiece, your character\'s mind is a political and philosophical battleground where ideologies are researched like technologies. * **The Fractional Idea:** Equipping a "Thought" into your inventory provides a mix of weird stat bonuses and penalties while it slowly cooks behind the scenes across a fractional time counter. * **The Nuance:** While a thought like "Homo Economicus" is only 23% internalized, it might give you a temporary -1 penalty to your empathy skill as your brain wrestles with the cold logic of capitalism. However, the moment the fractional clock hits 100%, the thought locks in permanently, completely rewriting your dialogue options and unlocking entirely new mechanics for the rest of the game.',
  },
];
