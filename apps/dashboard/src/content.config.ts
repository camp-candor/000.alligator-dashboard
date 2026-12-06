import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const dossierSchema = z.object({
    archiveBanner: z.string().optional(),
    metadata: z
        .object({
            recordNumber: z.string().optional(),
            code: z.string().optional(),
            role: z.string().optional(),
            department: z.string().optional(),
            archive: z.string().optional(),
            status: z.string().optional(),
            name: z.string().optional(),
            title: z.string().optional(),
            subtitle: z.string().optional(),
            systemId: z.string().optional(),
            subJurisdiction: z.string().optional(),
            threatToBiology: z.string().optional(),
            operativeFunction: z.string().optional(),
            apparatusAlignment: z.string().optional(),
            pathologicalDefense: z.string().optional(),
        })
        .optional(),
    portrait: z
        .object({
            primaryImageUrl: z.string().optional(),
            fallbackImageUrl: z.string().optional(),
            subjectLabel: z.string().optional(),
            subjectName: z.string().optional(),
            subjectMeta: z.string().optional(),
            altText: z.string().optional(),
            contrast: z.string().optional(),
            brightness: z.string().optional(),
            paperTintOpacity: z.number().optional(),
        })
        .optional(),
    labels: z
        .object({
            systemIdLabel: z.string().optional(),
            subJurisdictionLabel: z.string().optional(),
            operativeFunctionLabel: z.string().optional(),
            apparatusAlignmentLabel: z.string().optional(),
            pathologicalDefenseLabel: z.string().optional(),
        })
        .optional(),
    vitalsAndEnvironment: z
        .object({
            title: z.string().optional(),
            subtitle: z.string().optional(),
            telemetry: z
                .array(
                    z.object({
                        label: z.string().optional(),
                        value: z.string().optional(),
                        subtext: z.string().optional(),
                        badge: z.string().optional(),
                        status: z
                            .enum(['nominal', 'alert', 'eradicated', 'active'])
                            .optional(),
                    }),
                )
                .optional(),
            postureAndWalking: z
                .object({
                    title: z.string().optional(),
                    badge: z.string().optional(),
                    description: z.string().optional(),
                })
                .optional(),
            environmentAppearance: z
                .object({
                    title: z.string().optional(),
                    labels: z
                        .object({
                            officeEnvironmentLabel: z.string().optional(),
                            securityEscortLabel: z.string().optional(),
                            bootsAndClothesLabel: z.string().optional(),
                            scentLabel: z.string().optional(),
                        })
                        .optional(),
                    officeEnvironment: z.string().optional(),
                    securityEscort: z.string().optional(),
                    bootsAndClothes: z.string().optional(),
                    scent: z.string().optional(),
                })
                .optional(),
        })
        .optional(),
    operationalMatrix: z
        .object({
            title: z.string().optional(),
            subtitle: z.string().optional(),
            headers: z
                .object({
                    capability: z.string().optional(),
                    rating: z.string().optional(),
                    meaning: z.string().optional(),
                })
                .optional(),
            rows: z
                .array(
                    z.object({
                        token: z.string().optional(),
                        plainName: z.string().optional(),
                        state: z.string().optional(),
                        protocol: z.string().optional(),
                        plainProtocol: z.string().optional(),
                        active: z.boolean().optional(),
                    }),
                )
                .optional(),
        })
        .optional(),
    theoreticalArchitecture: z
        .object({
            headerTitle: z.string().optional(),
            headerBadge: z.string().optional(),
            quadrants: z
                .object({
                    rsa: z
                        .object({
                            title: z.string().optional(),
                            summary: z.string().optional(),
                        })
                        .optional(),
                    interpellation: z
                        .object({
                            title: z.string().optional(),
                            summary: z.string().optional(),
                        })
                        .optional(),
                    processWithoutSubject: z
                        .object({
                            title: z.string().optional(),
                            summary: z.string().optional(),
                        })
                        .optional(),
                    structuralOverdetermination: z
                        .object({
                            title: z.string().optional(),
                            summary: z.string().optional(),
                        })
                        .optional(),
                })
                .optional(),
            psychologicalEngine: z
                .object({
                    tagline: z.string().optional(),
                    title: z.string().optional(),
                    description: z.string().optional(),
                    watermark: z.string().optional(),
                })
                .optional(),
        })
        .optional(),
    tenPhaseProtocol: z
        .object({
            headerBarTitle: z.string().optional(),
            headerBarSuffix: z.string().optional(),
            manualCode: z.string().optional(),
            title: z.string().optional(),
            subtitle: z.string().optional(),
            phasePrefix: z.string().optional(),
            defaultAlertLabel: z.string().optional(),
            preamble: z.array(z.string()).optional(),
            phases: z
                .array(
                    z.object({
                        number: z.string().optional(),
                        title: z.string().optional(),
                        tag: z.string().optional(),
                        objective: z.string().optional(),
                        quote: z.string().optional(),
                        alert: z.string().optional(),
                        incidentFile: z.string().optional(),
                        details: z
                            .array(
                                z.object({
                                    label: z.string().optional(),
                                    content: z.string().optional(),
                                }),
                            )
                            .optional(),
                        instances: z
                            .array(
                                z.object({
                                    id: z.string().optional(),
                                    title: z.string().optional(),
                                    description: z.string().optional(),
                                }),
                            )
                            .optional(),
                        cards: z
                            .array(
                                z.object({
                                    title: z.string().optional(),
                                    content: z.string().optional(),
                                    subtext: z.string().optional(),
                                }),
                            )
                            .optional(),
                    }),
                )
                .optional(),
        })
        .optional(),
    testimonies: z
        .object({
            title: z.string().optional(),
            items: z
                .array(
                    z.object({
                        name: z.string().optional(),
                        role: z.string().optional(),
                        recordId: z.string().optional(),
                        quote: z.string().optional(),
                    }),
                )
                .optional(),
        })
        .optional(),
    threatToBiology: z
        .object({
            headerTitle: z.string().optional(),
            fieldCode: z.string().optional(),
            rating: z.string().optional(),
            ratingPrefix: z.string().optional(),
            ratingBadge: z.string().optional(),
            targetBadge: z.string().optional(),
            plainLanguageLabel: z.string().optional(),
            plainLanguageClarification: z.string().optional(),
            definitionLabel: z.string().optional(),
            operationalDefinition: z.string().optional(),
            dimensionsTitle: z.string().optional(),
            vectorPrefix: z.string().optional(),
            dimensions: z
                .array(
                    z.object({
                        vector: z.string().optional(),
                        altheusserianConcept: z.string().optional(),
                        content: z.string().optional(),
                    }),
                )
                .optional(),
            tacticalAdvisory: z
                .object({
                    warning: z.string().optional(),
                    quote: z.string().optional(),
                })
                .optional(),
        })
        .optional(),
    visualTheme: z
        .object({
            paperBackground: z.string().optional(),
            cardBackground: z.string().optional(),
            accentColor: z.string().optional(),
            borderColor: z.string().optional(),
            watermarkText: z.string().optional(),
        })
        .optional(),
})

const charactersCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/characters' }),
    schema: dossierSchema,
})

const artSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const historySchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const businessSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const writingSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const okWeirdoSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const comedySchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const gameDevSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const therapySchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const artCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/art' }),
    schema: artSchema,
})

const historyCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/history' }),
    schema: historySchema,
})

const businessCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/business' }),
    schema: businessSchema,
})

const writingCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/writing' }),
    schema: writingSchema,
})

const comedyCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/comedy' }),
    schema: comedySchema,
})

const researchCommonSchema = z
    .object({
        campaignMeta: z
            .object({
                campaignTitle: z.string().optional(),
                systemClassification: z.string().optional(),
                clearanceState: z.string().optional(),
                footerNotice: z.string().optional(),
                sourceVideoUrl: z.string().optional(),
                sourceVideoTitle: z.string().optional(),
                youtubeUrl: z.string().optional(),
                registryTitle: z.string().optional(),
                matrixSubtitle: z.string().optional(),
            })
            .optional(),
        modules: z.array(z.any()).optional(),
        dualPoolOverview: z.any().optional(),
        enduranceMechanics: z.any().optional(),
        healthMechanics: z.any().optional(),
        designPhilosophy: z.any().optional(),
    })
    .passthrough()

const animationSchema = researchCommonSchema
const filmStudiesSchema = researchCommonSchema
const fitnessSchema = researchCommonSchema
const gameDevCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/game-dev' }),
    schema: gameDevSchema,
})

const languageModelsSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})
const therapyCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/therapy' }),
    schema: therapySchema,
})

const philosophySchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const animationCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/animation' }),
    schema: animationSchema,
})
const filmStudiesCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/film-studies' }),
    schema: filmStudiesSchema,
})

const fitnessCollection = defineCollection({
    loader: glob({
        pattern: '**/*.json',
        base: './src/content/fitness',
    }),
    schema: fitnessSchema,
})
const languageModelsCollection = defineCollection({
    loader: glob({
        pattern: '**/*.json',
        base: './src/content/language-models',
    }),
    schema: languageModelsSchema,
})

const philosophyCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/philosophy' }),
    schema: philosophySchema,
})

const musicSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const musicCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/music' }),
    schema: musicSchema,
})

const religionSchema = z.object({
    campaignMeta: z
        .object({
            campaignTitle: z.string().optional(),
            systemClassification: z.string().optional(),
            clearanceState: z.string().optional(),
            footerNotice: z.string().optional(),
            sourceVideoUrl: z.string().optional(),
            sourceVideoTitle: z.string().optional(),
            youtubeUrl: z.string().optional(),
            registryTitle: z.string().optional(),
            matrixSubtitle: z.string().optional(),
        })
        .optional(),
    modules: z.array(z.any()).optional(),
    dualPoolOverview: z.any().optional(),
    enduranceMechanics: z.any().optional(),
    healthMechanics: z.any().optional(),
    designPhilosophy: z.any().optional(),
})

const religionCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/religion' }),
    schema: religionSchema,
})

const okWeirdoCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/ok-weirdo' }),
    schema: okWeirdoSchema,
})

const podsSchema = z
    .object({
        podIdentity: z.any().optional(),
        theProblemWeAreSolving: z.any().optional(),
        coreDeliverables: z.any().optional(),
        aiDataWorkflows: z.any().optional(),
        handOffProtocols: z.any().optional(),
        internalOperatingRhythm: z.any().optional(),
        antiPatterns: z.any().optional(),
        failureModesAndEscalation: z.any().optional(),
        operationalMetrics: z.any().optional(),
        glossaryOfPodSpecificTerms: z.any().optional(),
    })
    .passthrough()

const podsCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/pods' }),
    schema: podsSchema,
})

export const collections = {
    'pods': podsCollection,
    'ok-weirdo': okWeirdoCollection,
    'religion': religionCollection,
    'music': musicCollection,
    'language-models': languageModelsCollection,
    'philosophy': philosophyCollection,
    'business': businessCollection,
    'writing': writingCollection,
    'comedy': comedyCollection,
    'game-dev': gameDevCollection,
    'characters': charactersCollection,
    'art': artCollection,
    'animation': animationCollection,
    'history': historyCollection,
    'therapy': therapyCollection,
    'film-studies': filmStudiesCollection,
    'fitness': fitnessCollection,
}
