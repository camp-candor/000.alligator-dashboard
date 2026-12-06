export interface MonolithSection {
    id: string
    number: string
    code: string
    title: string
    bottomLeft: string
    bottomRight: string
}

export interface WorkflowStep {
    step: string
    title: string
    description: string
    protocol: string
    slaMinutes?: number
    assignedRole?: string
    checklist?: string[]
    toolsUsed?: string[]
}

export interface ScopeBoundary {
    title: string
    status: 'OUT OF SCOPE' | 'IN SCOPE' | 'DELEGATED'
    description: string
}

export interface PodContract {
    type: 'UPSTREAM' | 'DOWNSTREAM' | 'PARALLEL'
    podId: string
    podName: string
    contractType: string
    description: string
    metaLabel: string
    slaOrRights: string
}

export interface HumanRole {
    roleCode: string
    title: string
    tag: string
    accountableType: string
    description: string
    responsibilities: string[]
}

export interface RiskFactor {
    iconType: 'failure' | 'threat' | 'circuit_breaker'
    badgeTitle: string
    description: string
}

export interface PodDossier {
    podId: string
    podName: string
    subTitle: string
    macroNode: string
    tier: string
    status: string
    registryRef: string
    timestamp: string
    custodian: string
    recordDate: string
    version: string
    identity: {
        coreMission: string
        whyExists: string
        accountableOutcome: string
    }
    scopeBoundaries: ScopeBoundary[]
    workflowSteps: WorkflowStep[]
    headcountAllocation: string
    humanRoles: HumanRole[]
    designPrimitives: {
        intentSpecification: string
        primaryValues: { label: string; text: string }[]
        repositoryArchitecture: string
        dataPattern: string
        accessMode: string
    }
    contracts: PodContract[]
    risks: RiskFactor[]
    governance: {
        version: string
        versionDate: string
        specSummary: string
        retentionPolicy: string
        custodianInfo: string
    }
}

export interface DefectShot {
    id: string
    shotCode: string
    scenePod: string
    defectType:
        | 'ANATOMICAL_EXTRA_DIGIT'
        | 'SEAM_TEAR'
        | 'TEMPORAL_FLICKER'
        | 'TEXTURE_CRAWL'
    description: string
    rawFrameUrl: string
    repairedFrameUrl: string
    confidenceCv: number
    currentStepIndex: number
    approvedByQa: boolean
    signedOffByArtist: boolean
    escalatedToFoundation: boolean
    immutableHash?: string
    notes: string[]
}

export interface MonolithMeta {
    number: string
    code: string
    headerTitle: string
    innerTitle: string
    bottomLeft: string
    bottomRight: string
}

export interface SectionTitles {
    identityTableTitle?: string
    whyPodExistsTitle?: string
    accountableOutcomeTitle?: string
    outsidePurposeTitle?: string
    boundaryConditionsTitle?: string
    toolingSpecificsTitle?: string
    failureModesTitle?: string
    idleBlockedTitle?: string
    whySplitRolesTitle?: string
    primaryAiToolingSummaryTitle?: string
    singleBiggestFailureTitle?: string
    weakerSignalTitle?: string
    mitigationTitle?: string
    costErrorTitle?: string
    escalationTitle?: string
    successCriteriaTitle?: string
    contractSuccessLabel?: string
    intentSuccessLabel?: string
    concreteDivergenceTitle?: string
    openQuestionsTitle?: string
    versionControlTitle?: string
    deprecationPolicyLabel?: string
    ownerRecordLabel?: string
    [key: string]: any
}

export interface PodDatabaseSchema {
    podIdentity?: any
    monolithMetadata?: {
        monolith01?: MonolithMeta
        monolith02?: MonolithMeta
        monolith03?: MonolithMeta
        monolith04?: MonolithMeta
        monolith05?: MonolithMeta
        monolith06?: MonolithMeta
        monolith07?: MonolithMeta
        monolith08?: MonolithMeta
        [key: string]: any
    }
    sectionTitles?: SectionTitles
    purpose?: any
    methodAndWorkflow?: any
    humanRolesAndLabor?: any
    designPrimitives?: any
    relationshipsAndContracts?: any
    riskAndMitigation?: any
    boundaryLimits?: any
    successCriteria?: any
    notesAndGovernance?: any
    [key: string]: any
}
