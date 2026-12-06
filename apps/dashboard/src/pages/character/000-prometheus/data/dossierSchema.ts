import {
  DOSSIER_META,
  TELEMETRY_STATS,
  OPERATIONAL_MATRIX,
  TESTIMONIES,
  PROTOCOL_PHASES,
} from './dossier035';
import type { DossierDatabase } from '../types';

export const DEFAULT_DOSSIER_DATABASE: DossierDatabase = {
  archiveBanner: 'WIREGRASS BASIN ARCHIVE // DOSSIER 035',
  metadata: {
    recordNumber: DOSSIER_META.recordNumber,
    code: DOSSIER_META.code,
    role: DOSSIER_META.role,
    department: DOSSIER_META.department,
    archive: DOSSIER_META.archive,
    status: DOSSIER_META.status,
    name: DOSSIER_META.name,
    title: DOSSIER_META.title,
    subtitle: DOSSIER_META.subtitle,
    systemId: DOSSIER_META.systemId,
    subJurisdiction: DOSSIER_META.subJurisdiction,
    threatToBiology: DOSSIER_META.threatToBiology,
    operativeFunction: DOSSIER_META.operativeFunction,
    apparatusAlignment: DOSSIER_META.apparatusAlignment,
    pathologicalDefense: DOSSIER_META.pathologicalDefense,
  },
  portrait: {
    primaryImageUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    fallbackImageUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop',
    subjectLabel: 'SUBJECT:',
    subjectName: 'Prometheus Postmodern Daughtry',
    subjectMeta:
      'The Roadside Hustler / CEO of the Leviathan // Philosophy: Thomas Hobbes (Leviathan & The State of Nature)',
    altText:
      'Prometheus Postmodern Daughtry - Photographic Identification // The Roadside Hustler / CEO of the Leviathan',
    contrast: 'contrast-125',
    brightness: 'brightness-105',
    paperTintOpacity: 20,
    telemetryPerimeter:
      'PERIMETER: DAUGHTRY\'S LEVIATHAN // SOUTHEAST INTERSTATE EXITS // THREE-INCH REINFORCED ACRYLIC',
    telemetryAnchor:
      'HISTORICAL ANCHOR: THOMAS HOBBES (1651) // LEVIATHAN // THE STATE OF NATURE',
  },
  labels: {
    systemIdLabel: 'SYSTEM ID:',
    subJurisdictionLabel: 'SUB-JURISDICTION:',
    operativeFunctionLabel: 'OPERATIVE FUNCTION',
    apparatusAlignmentLabel: 'APPARATUS ALIGNMENT',
    pathologicalDefenseLabel: 'PATHOLOGICAL DEFENSE',
  },
  vitalsAndEnvironment: {
    title: 'VITALS & TOTALITARIAN FORENSIC TELEMETRY',
    subtitle:
      'Physiological metrics during 3:00 AM interstate concourse inspection, acrylic habitat acoustic testing, and sovereign contract execution',
    telemetry: TELEMETRY_STATS,
    postureAndWalking: {
      title: 'POSTURE & WALKING STYLE',
      badge: 'THE LEVIATHAN\'S PLINTH & THE MECHANISTIC GLIDE',
      description:
        'Extreme, unrelenting, agonizingly curated mass and frictionlessness. Energy centered deep in chest and base of spine like an immovable Roman column, occupying space with monumental authority and zero wasted kinetic energy. When moving, he executes a smooth, continuous hydraulic momentum without yielding, crowds and subordinates physically parting like water around the bow of a battleship.',
    },
    environmentAppearance: {
      title: 'ENVIRONMENT & PHYSICAL APPEARANCE',
      labels: {
        officeEnvironmentLabel: 'Interstate Megacomplex & Menagerie:',
        securityEscortLabel: 'Corporate Security & Sovereign Tools:',
        bootsAndClothesLabel: 'The Corporate Safari Attire:',
        scentLabel: 'Olfactory Profile:',
      },
      officeEnvironment:
        'Sprawling, heavily fortified franchise of colossal roadside menageries and pristine truck stops; hundred-foot burning neon signs, acres of flawless bleached concrete, brutalist sterile domes caging apex predators behind three inches of reinforced acrylic glass, and yellow Caterpillar bulldozers idling on the perimeter.',
      securityEscort:
        'Heavily armed, uniformed private security forces with riot gear, tear gas, zip-ties, and state-sanctioned operational licenses; digital decibel meter, laser-guided surface thermometer, pristine clipboard, and tactical radio clipped to belt serving as the Sovereign\'s sword.',
      bootsAndClothes:
        'Immaculate, tailored tactical-corporate wear--crisp, heavy-cotton, short-sleeve button-down shirts in stark white or slate gray, pristine dark tactical trousers, heavy brushed-steel luxury watch, and solid silver tie clip shaped subtly like cage bars.',
      scent:
        'Sharp industrial floor bleach, metallic tang of electrical ozone from hundred-foot neon signs, expensive leather car interior, and crisp, sterile high-end cedar cologne--smells like a newly constructed hospital wing.',
    },
  },
  operationalMatrix: {
    title: 'CAPABILITIES & HOBBESIAN TOTALITARIAN ARCHITECTURE',
    subtitle:
      'Totalitarian sovereignty, State of Nature eradication, and the absolute monopoly on violence',
    headers: {
      capability: 'CAPABILITY / PROTOCOL',
      rating: 'STATE',
      meaning: 'OPERATIONAL MEANING',
    },
    rows: OPERATIONAL_MATRIX.map((row) => ({
      token: row.token,
      plainName:
        row.token === 'LEVIATHAN_SOVEREIGNTY'
          ? 'Leviathan Sovereignty'
          : row.token === 'LEVIATHANS_PLINTH'
          ? 'The Leviathan\'s Plinth'
          : row.token === 'MECHANISTIC_GLIDE'
          ? 'The Mechanistic Glide'
          : row.token === 'SOVEREIGNS_SCAN'
          ? 'The Sovereign\'s Scan'
          : row.token === 'SOVEREIGNS_DECREE'
          ? 'The Sovereign\'s Decree'
          : row.token === 'MONOPOLY_ON_VIOLENCE'
          ? 'Monopoly on Violence'
          : row.token === 'ACRYLIC_CONTAINMENT_SHIELD'
          ? 'Three-Inch Acrylic Containment'
          : row.token === 'BULLDOZER_EXPANSION_PURGE'
          ? 'Bulldozer Expansion Purge'
          : row.token === 'STATE_OF_NATURE_ERADICATION'
          ? 'State of Nature Eradication'
          : row.token === 'TRAUMA_COWARDICE_ARMOR'
          ? 'Trauma Cowardice Armor'
          : row.token,
      state: row.state,
      protocol: row.protocol,
      plainProtocol: row.protocol,
      active: row.active ?? true,
    })),
  },
  theoreticalArchitecture: {
    headerTitle: 'CORE THEORETICAL ARCHITECTURE',
    headerBadge: 'THOMAS HOBBES: LEVIATHAN & THE STATE OF NATURE (1651)',
    quadrants: {
      rsa: {
        title: 'THE STATE OF NATURE & WAR OF ALL AGAINST ALL',
        summary:
          'Without an absolute, central authority, human existence is a perpetual "war of every man against every man," where life is "solitary, poor, nasty, brutish, and short." To Daughtry, nature is not romantic; it is an intolerable slaughterhouse.',
      },
      interpellation: {
        title: 'THE SOCIAL CONTRACT & SURRENDER OF LIBERTIES',
        summary:
          'To escape violent death, humanity must voluntarily surrender all liberties to a single, undivided sovereign power. Daughtry\'s truck stops function with zero crime because subjects trade total freedom for total security.',
      },
      processWithoutSubject: {
        title: 'MONISTIC MATERIALISM & BIOLOGICAL AUTOMATA',
        summary:
          'Humans and animals are complex biological meat-machines governed purely by mechanical laws of appetite (desire for comfort) and aversion (fear of violent death). Morality, souls, and higher purposes are illusions.',
      },
      structuralOverdetermination: {
        title: 'THE UNDIVIDED SOVEREIGN & MONOPOLY ON VIOLENCE',
        summary:
          'Contracts without swords are mere words with no strength to secure a man. The Sovereign must wield overwhelming legal and physical violence, bulldozing independent competitors and crushing chaotic mobs on his asphalt.',
      },
    },
    psychologicalEngine: {
      tagline: 'THE PSYCHOLOGICAL ENGINE // THE EXISTENTIAL VOID',
      title: 'THE ABSOLUTE SOVEREIGN VS. THE SHIVERING COWARD IN A CONCRETE BUNKER',
      description:
        'Daughtry believes he is a transcendent savior delivering peace through concrete and contracts. In reality, his empire is an agonizing trauma response to cosmic cowardice. He cages the beasts behind three-inch acrylic not to educate the public, but to reassure his shivering inner child that he has conquered the dark. When mystic Adince Louvin exposes that the feral beast already lives inside his heart, his entire architectural fortress collapses into a broken sob.',
      watermark: 'THOMAS HOBBES',
    },
  },
  tenPhaseProtocol: {
    headerBarTitle: '10-PHASE ACTOR & STRUCTURAL ARCHITECTURE',
    headerBarSuffix: 'PHASES ACTIVE',
    manualCode: 'CRITICAL ACTOR MANUAL // DOSSIER 035',
    title: 'Building Character 035: Prometheus Postmodern Daughtry',
    subtitle:
      'The Roadside Hustler / CEO of the Leviathan | Philosophy: Thomas Hobbes (Leviathan & The State of Nature)',
    phasePrefix: 'PHASE',
    defaultAlertLabel: 'OPERATIONAL ALERT / TOTALITARIAN PROTOCOL:',
    preamble: [
      'To play Prometheus Postmodern Daughtry is to execute a terrifying, bloodless, totalitarian eradication of the wild. In contemporary cinematic storytelling, the "roadside zoo owner" or "exotic animal hustler" is almost universally portrayed as a chaotic, mullet-wearing, drug-addled narcissist--a lovable but disastrous trainwreck operating in a state of perpetual, squalid anarchy. Prometheus Postmodern Daughtry violently, clinically, and surgically slaughters this archetype. He is not a chaotic mess. He is not a trainwreck. He is the CEO and absolute, unblinking dictator of Daughtry\'s Leviathan, a sprawling, aggressively expanding franchise of colossal roadside menageries, heavily fortified truck stops, and exotic animal exhibits dominating the interstate exits across the Southeast.',
      'Daughtry is the living, breathing, immaculate embodiment of the 17th-century English philosopher Thomas Hobbes. In his 1651 masterpiece, Leviathan, Hobbes argued that without a terrifying, absolute, and central authority, the natural condition of mankind is a "war of every man against every man," where life is "solitary, poor, nasty, brutish, and short." To escape this horrific State of Nature, humanity must surrender all of its liberties to a single, undivided sovereign power that brings order through a monopoly on violence and fear.',
      'In the rotting, industrially devastated ecosystem of the Wiregrass basin, Daughtry has built his franchise exactly on this premise. His compounds are towering fortresses of pristine concrete, burning neon, and massive air-conditioned domes. He does not love the snarling panthers and twelve-foot alligators he cages behind three inches of reinforced acrylic glass. To him, they are the literal, physical embodiment of the State of Nature: raw, brutal, chaotic violence. He sells the tourists the visceral, terrifying proof of why they need the Leviathan to keep them safe. His truck stops are totalitarian micro-states with zero crime, flooded with security cameras and armed guards. He provides total security, but he demands absolute, unthinking compliance. He views human beings as complex machines driven only by aversions (fear) and appetites (desire), herding them through his gift shops with mathematical, mechanistic efficiency.',
      'How do you play a man who views freedom as a disease and a concrete cage as the highest form of human achievement? How do you embody a CEO who uses a captive bear not as an attraction, but as a philosophical threat? You must locate a state of profound, terrifying, absolute, unyielding authority. Daughtry does not negotiate with the wild; he paves it. Here is the exhaustive, ten-phase architecture required to put Hobbesian materialism into the human body, extending to the absolute limits of the actor\'s craft.',
    ],
    phases: PROTOCOL_PHASES.map((p) => ({
      number: p.number,
      title: p.title,
      tag: p.tag,
      objective: p.objective,
      quote: p.quote,
      alert: p.alert,
      incidentFile: p.incidentFile,
      details: p.details,
      instances: p.instances,
      cards: p.cards,
    })),
  },
  testimonies: {
    title: 'NETWORK TESTIMONIES // REGIONAL SURVEILLANCE & APPRAISALS',
    items: TESTIMONIES.map((t) => ({
      name: t.name,
      role: t.role,
      recordId: t.recordId,
      quote: t.quote,
    })),
  },
  threatToBiology: {
    headerTitle: 'FIELD CLASSIFICATION EXPLAINED',
    fieldCode: 'CODE: THREAT TO BIOLOGY / HOBBESIAN TOTALITARIANISM',
    rating: 'CENTRALIZED TOTALITARIAN ABSOLUTISM & STATE OF NATURE ERADICATION',
    ratingPrefix: 'RATING:',
    ratingBadge: 'THE LEVIATHAN\'S MONOPOLY ON VIOLENCE & THREE-INCH ACRYLIC',
    targetBadge: 'WARNING: ZERO TOLERANCE FOR INDEPENDENT ANARCHY',
    plainLanguageLabel: 'WHAT THIS FIELD MEANS IN PLAIN LANGUAGE:',
    plainLanguageClarification:
      'Prometheus Postmodern Daughtry operates Daughtry\'s Leviathan, an interstate empire of fortified roadside menageries and truck stops. Embodying Thomas Hobbes\'s 1651 treatise Leviathan, he views human beings as biological machines driven by fear of violent death and appetite for comfort. He houses apex predators behind three inches of reinforced acrylic glass as living proof of the horrors of the State of Nature, uses private security and Caterpillar bulldozers to seize and pave over independent roadside zoos, and enforces absolute compliance to mask a paralyzing personal terror of the chaotic universe.',
    definitionLabel: 'OFFICIAL HOBBESIAN-OPERATIONAL DEFINITION:',
    operationalDefinition: DOSSIER_META.threatToBiologyDetails.summary,
    dimensionsTitle: 'THE THREE VECTORS OF DAUGHTRY\'S HOBBESIAN TOTALITARIANISM:',
    vectorPrefix: 'VECTOR',
    dimensions: DOSSIER_META.threatToBiologyDetails.dimensions.map((d) => ({
      vector: d.vector,
      altheusserianConcept: d.altheusserianConcept,
      content: d.content,
    })),
    tacticalAdvisory: {
      warning:
        'TACTICAL ADVISORY: Independent roadside operators, environmentalists, and local authorities must NEVER rely on appeals to natural rights or independent property. Daughtry mobilizes state-sanctioned corporate contracts backed by overwhelming physical force.',
      quote:
        '"You think that piece of rusted pipe makes you a free man. It doesn\'t. It just makes you a savage waiting to be killed by a bigger savage... Sign the contract. Surrender your land to the Leviathan. I will pave this mud. I will put your beasts in sterile cages. I will give you a paycheck, and you will never have to be afraid of the dark again. Put the gun down, before I let the bulldozers do my negotiating for me." -- Prometheus Postmodern Daughtry',
    },
  },
  visualTheme: {
    paperBackground: '#fcf9f2',
    cardBackground: '#f6f3ec',
    accentColor: '#ba1a1a',
    borderColor: '#000000',
    watermarkText: 'THOMAS HOBBES',
  },
};

const STORAGE_KEY = 'wiregrass_dossier_035_prometheus_daughtry_db';

export function loadSavedDatabase(): DossierDatabase {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate that the saved database matches character 035
      if (parsed?.metadata?.recordNumber === '035') {
        return {
          ...DEFAULT_DOSSIER_DATABASE,
          ...parsed,
          archiveBanner: parsed.archiveBanner || DEFAULT_DOSSIER_DATABASE.archiveBanner,
          metadata: { ...DEFAULT_DOSSIER_DATABASE.metadata, ...(parsed.metadata || {}) },
          portrait: { ...DEFAULT_DOSSIER_DATABASE.portrait, ...(parsed.portrait || {}) },
          labels: { ...DEFAULT_DOSSIER_DATABASE.labels, ...(parsed.labels || {}) },
          vitalsAndEnvironment: {
            ...DEFAULT_DOSSIER_DATABASE.vitalsAndEnvironment,
            ...(parsed.vitalsAndEnvironment || {}),
            environmentAppearance: {
              ...DEFAULT_DOSSIER_DATABASE.vitalsAndEnvironment.environmentAppearance,
              ...(parsed.vitalsAndEnvironment?.environmentAppearance || {}),
              labels: {
                ...DEFAULT_DOSSIER_DATABASE.vitalsAndEnvironment.environmentAppearance.labels,
                ...(parsed.vitalsAndEnvironment?.environmentAppearance?.labels || {}),
              },
            },
          },
          operationalMatrix: {
            ...DEFAULT_DOSSIER_DATABASE.operationalMatrix,
            ...(Array.isArray(parsed.operationalMatrix)
              ? { rows: parsed.operationalMatrix }
              : parsed.operationalMatrix || {}),
            headers: {
              ...DEFAULT_DOSSIER_DATABASE.operationalMatrix.headers,
              ...(parsed.operationalMatrix?.headers || {}),
            },
          },
          theoreticalArchitecture: {
            ...DEFAULT_DOSSIER_DATABASE.theoreticalArchitecture,
            ...(parsed.theoreticalArchitecture || {}),
          },
          tenPhaseProtocol: {
            ...DEFAULT_DOSSIER_DATABASE.tenPhaseProtocol,
            ...(parsed.tenPhaseProtocol || {}),
          },
          testimonies: {
            ...DEFAULT_DOSSIER_DATABASE.testimonies,
            ...(Array.isArray(parsed.testimonies)
              ? { items: parsed.testimonies }
              : parsed.testimonies || {}),
          },
          threatToBiology: {
            ...DEFAULT_DOSSIER_DATABASE.threatToBiology,
            ...(parsed.threatToBiology || {}),
          },
          visualTheme: {
            ...DEFAULT_DOSSIER_DATABASE.visualTheme,
            ...(parsed.visualTheme || {}),
          },
        };
      }
    }
  } catch (err) {
    console.warn('Failed to load database from localStorage, using defaults', err);
  }
  return DEFAULT_DOSSIER_DATABASE;
}

export function saveDatabase(db: DossierDatabase): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.error('Failed to save database to localStorage', err);
  }
}

export function resetSavedDatabase(): DossierDatabase {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear database in localStorage', err);
  }
  return DEFAULT_DOSSIER_DATABASE;
}
