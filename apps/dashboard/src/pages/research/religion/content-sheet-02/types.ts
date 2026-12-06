export interface DossierModule {
    id: string
    chapterIndex?: number
    chapterTitle?: string
    topicCategory?: string
    punchyBadge?: string
    fileRef?: string
    clearance?: string
    status?: 'DECRYPTED' | 'ENCRYPTED' | 'CORRUPTED' | string
    summary: string
    youtubeUrl?: string
    videoTimestamp?: string
    thesisStatement?: string
    dramaturgicalAnalysis?: string
    narrativeFriction?: string
    craftNotice?: string
    contextualTechnique?: string
    sceneDialogueQuote?: string
    audiencePsychology?: string
    diagnosticInquiry?: string
    inquirySynthesis?: string
    takeawayPrinciple?: string
    encryptionHint?: string
    decryptionKey?: string

    // Legacy fields for backward compatibility
    unit?: string
    session?: string
    title?: string
    japaneseTitle?: string
    col1Number?: string
    col1Italic?: string
    col1Text?: string
    col1TextExtra?: string
    col1Notice?: string
    col2Text1?: string
    col2Text2?: string
    col2Text3?: string
    col3Text1?: string
    col3Text2?: string
    col3Text3?: string
}

export interface DossierFile extends DossierModule {}

export interface CampaignMeta {
    campaignTitle: string
    systemClassification: string
    clearanceState: string
    footerNotice: string
    sourceVideoUrl?: string
    sourceVideoTitle?: string
    youtubeUrl?: string
    registryTitle?: string
    matrixSubtitle?: string
}

export interface DatabaseSchema {
    campaignMeta: CampaignMeta
    modules?: DossierModule[]
    // Legacy
    dualPoolOverview?: DossierFile
    enduranceMechanics?: DossierFile
    healthMechanics?: DossierFile
    designPhilosophy?: DossierFile
}

export type ModuleKey =
    | 'full'
    | 'campaignMeta'
    | 'modules'
    | 'dualPoolOverview'
    | 'enduranceMechanics'
    | 'healthMechanics'
    | 'designPhilosophy'
