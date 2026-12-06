// scripts/check-boundary.cjs
const { execSync } = require('node:child_process')
const path = require('node:path')

const TARGET_BOUNDARY = 'apps/995.library/995.library/'

console.log(
    `>> [INIT] Asserting immutable harness boundary for: ${TARGET_BOUNDARY}`,
)

try {
    const statusOutput = execSync(
        'git status -s apps/995.library/995.library/',
        {
            encoding: 'utf8',
            stdio: ['pipe', 'pipe', 'pipe'],
        },
    ).trim()

    if (statusOutput.length > 0) {
        console.error(
            ':: [BOUNDARY_BREACH] Unauthorized changes detected in immutable harness:',
        )
        console.error(statusOutput)
        console.error(
            `:: [REMEDIATION] Run 'git restore ${TARGET_BOUNDARY}' to restore harness baseline.`,
        )
        process.exit(1)
    }

    console.log('>> [OK] Immutable harness boundary held firm (0 dirty bytes).')
    process.exit(0)
} catch (err) {
    console.error(
        `:: [ERROR] Failed to execute Git boundary check: ${err.message}`,
    )
    process.exit(1)
}
