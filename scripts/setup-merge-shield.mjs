import { execSync } from 'node:child_process'

// 3b. Arm Git Hooks (.husky/_)
try {
    execSync('git config core.hooksPath .husky/_', { stdio: 'pipe' })
    console.log(
        '>> [OK] Git hooks path armed locally (core.hooksPath = .husky/_).',
    )
} catch (err) {
    console.error(':: [FAIL] Failed to configure core.hooksPath:', err.message)
    process.exit(1)
}
