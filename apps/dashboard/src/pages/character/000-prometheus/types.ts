import {
    DOSSIER_META,
    TELEMETRY_STATS,
    OPERATIONAL_MATRIX,
    TESTIMONIES,
    PROTOCOL_PHASES,
} from './data/dossier035'

export interface DossierMetadata {
    recordNumber: string
    code: string
    role: string
    department: string
    archive: string
    status: string
    name: string
    title: string
    subtitle: string
    systemId: string
    subJurisdiction: string
    threatToBiology: string
    operativeFunction: string
    apparatusAlignment: string
    pathologicalDefense: string
}

export interface SubjectPortraitVisual {
    primaryImageUrl: string
    fallbackImageUrl: string
    subjectLabel: string
    subjectName: string
    subjectMeta: string
    altText: string
    contrast: string
    brightness: string
    paperTintOpacity: number
    telemetryPerimeter?: string
    telemetryAnchor?: string
}

export interface TelemetryStat {
    metric: string
    value: string
}

export interface VitalsAndEnvironment {
    title: string
    subtitle: string
    telemetry: TelemetryStat[]
    postureAndWalking: {
        title: string
        badge: string
        description: string
    }
    environmentAppearance: {
        title: string
        labels: {
            officeEnvironmentLabel: string
            externalActionLabel: string
        }
        description: string
    }
}

export interface OperationalMatrixRow {
    token: string
    active: boolean
    state: string
    protocol: string
    plainName?: string
    plainProtocol?: string
}

export interface OperationalMatrix {
    title: string
    subtitle: string
    headers: {
        capability: string
        rating: string
        meaning: string
    }
    rows: OperationalMatrixRow[]
}

export interface TheoreticalConcept {
    title: string
    summary: string
}

export interface TheoreticalArchitecture {
    headerTitle: string
    headerBadge: string
    quadrants: {
        rsa: TheoreticalConcept
        interpellation: TheoreticalConcept
        processWithoutSubject: TheoreticalConcept
        structuralOverdetermination: TheoreticalConcept
    }
    psychologicalEngine: {
        watermark: string
        tagline: string
        title: string
        description: string
    }
}

export interface Testimony {
    name: string
    recordId: string
    role: string
    quote: string
}

export interface TestimoniesSection {
    title: string
    items: Testimony[]
}

export interface ThreatVector {
    vector: string
    altheusserianConcept: string
    content: string
}

export interface ThreatToBiologySection {
    headerTitle: string
    fieldCode: string
    ratingPrefix: string
    rating: string
    ratingBadge: string
    targetBadge: string
    plainLanguageLabel: string
    plainLanguageClarification: string
    definitionLabel: string
    operationalDefinition: string
    dimensionsTitle: string
    vectorPrefix: string
    dimensions: ThreatVector[]
    tacticalAdvisory: {
        warning: string
        quote: string
    }
}

export interface ProtocolDetail {
    label: string
    content: string
}

export interface ProtocolInstance {
    id: string
    title: string
    description: string
}

export interface ProtocolCard {
    title: string
    content: string
    subtext?: string
}

export interface ProtocolPhase {
    number: string
    title: string
    tag: string
    objective?: string
    alert?: string
    incidentFile?: string
    quote?: string
    details?: ProtocolDetail[]
    instances?: ProtocolInstance[]
    cards?: ProtocolCard[]
}

export interface ProtocolArchitecture {
    headerBarTitle: string
    headerBarSuffix: string
    manualCode: string
    title: string
    subtitle: string
    preamble: string[]
    phasePrefix: string
    defaultAlertLabel: string
    phases: ProtocolPhase[]
}

export interface DossierDatabase {
    archiveBanner: string
    metadata: DossierMetadata
    portrait: SubjectPortraitVisual
    labels: {
        systemIdLabel: string
        subJurisdictionLabel: string
        operativeFunctionLabel: string
        apparatusAlignmentLabel: string
        pathologicalDefenseLabel: string
    }
    vitalsAndEnvironment: VitalsAndEnvironment
    operationalMatrix: OperationalMatrix
    theoreticalArchitecture: TheoreticalArchitecture
    testimonies: TestimoniesSection
    threatToBiology: ThreatToBiologySection
    tenPhaseProtocol: ProtocolArchitecture
}
