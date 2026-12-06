import type { RuleSection } from './types'

export const CORE_RULES: RuleSection[] = [
    {
        title: 'PERCENTILE CHALLENGES (d100)',
        description:
            'All actions are resolved by rolling two ten-sided dice (d100), aiming to roll equal to or under your Skill or Stat rating. A roll of 01 is always a Critical Success, and a roll of 00 (100) is always a Critical Failure.',
    },
    {
        title: 'MATCHED ROLLS',
        description:
            'Rolling doubles (11, 22, 33, 44, 55, 66, 77, 88, 99) represents a twist of fate. If the roll is a success, it is a Matched Success (extraordinarily positive). If it is a failure, it is a Matched Failure (disastrously bad).',
    },
    {
        title: 'THE FLIP-FLOP',
        description:
            'Obsessions and magickal charges allow you to swap the tens and ones digit of a d100 roll. For example, if you have a Skill of 45 and roll a 51 (failure), a Flip-Flop turns it into a 15 (success).',
    },
    {
        title: 'STRESS & SHOCK GAUGES',
        description:
            'The human mind faces stress on five axes: Violence (fear of bodily harm), Unnatural (occult reality breaks), Helplessness (loss of control), Isolation (abandonment), and Self (compromising personal morals). Each gauge has 10 Hardened slots (numbing your soul) and 5 Failed slots (leading to madness).',
    },
]

export const SHOCK_GAUGES_LAYOUT = [
    {
        axis: 'VIOLENCE',
        hardened: [
            true,
            true,
            true,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
        ],
        failed: [true, false, false, false, false],
    },
    {
        axis: 'UNNATURAL',
        hardened: [
            true,
            true,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
        ],
        failed: [true, true, false, false, false],
    },
    {
        axis: 'HELPLESSNESS',
        hardened: [
            true,
            true,
            true,
            true,
            false,
            false,
            false,
            false,
            false,
            false,
        ],
        failed: [false, false, false, false, false],
    },
    {
        axis: 'ISOLATION',
        hardened: [
            true,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
        ],
        failed: [true, true, true, false, false],
    },
    {
        axis: 'SELF',
        hardened: [
            true,
            true,
            true,
            false,
            false,
            false,
            false,
            false,
            false,
            false,
        ],
        failed: [true, false, false, false, false],
    },
]
