// scripts/check-ascii.cjs
const fs = require('node:fs')
const path = require('node:path')

const ROOT_DIR = path.resolve(__dirname, '..')
const TARGET_DIRS = ['packages', 'apps', 'scripts']
const TARGET_FILES = [
    'package.json',
    'tsconfig.json',
    'tsconfig.base.json',
    '.gitignore',
]
const EXCLUDE_DIRS = new Set([
    'node_modules',
    'dist',
    '.git',
    '.wrangler',
    '.mf',
    '995.library',
    'test',
])
const EXTENSIONS = new Set([
    '.ts',
    '.tsx',
    '.js',
    '.jsx',
    '.cjs',
    '.mjs',
    '.json',
    '.md',
    '.txt',
    '.yml',
    '.yaml',
])

let violationCount = 0

function scanFile(filePath) {
    const content = fs.readFileSync(filePath)
    let lineNumber = 1
    let columnNumber = 1

    for (let i = 0; i < content.length; i++) {
        const byte = content[i]

        if (byte === 0x0a) {
            // Newline '\n'
            lineNumber++
            columnNumber = 1
            continue
        }

        // Ceiling: 0x7F (7-bit clean ASCII)
        if (byte > 0x7f) {
            console.error(
                `:: [FAIL] Non-ASCII byte 0x${byte.toString(16).toUpperCase()} detected at ${path.relative(ROOT_DIR, filePath)}:${lineNumber}:${columnNumber}`,
            )
            violationCount++
        }

        columnNumber++
    }
}

function sweepDirectory(dirPath) {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true })

    for (const entry of entries) {
        if (EXCLUDE_DIRS.has(entry.name)) continue

        const fullPath = path.join(dirPath, entry.name)

        if (entry.isDirectory()) {
            sweepDirectory(fullPath)
        } else if (entry.isFile()) {
            const ext = path.extname(entry.name).toLowerCase()
            if (EXTENSIONS.has(ext)) {
                scanFile(fullPath)
            }
        }
    }
}

console.log('>> [INIT] Executing 7-bit clean ASCII compliance scan...')

for (const target of TARGET_FILES) {
    const fullPath = path.join(ROOT_DIR, target)
    if (fs.existsSync(fullPath)) {
        scanFile(fullPath)
    }
}

for (const targetDir of TARGET_DIRS) {
    const fullPath = path.join(ROOT_DIR, targetDir)
    if (fs.existsSync(fullPath)) {
        sweepDirectory(fullPath)
    }
}

if (violationCount > 0) {
    console.error(
        `>> [ERROR] ASCII compliance check failed with ${violationCount} violation(s).`,
    )
    process.exit(1)
}

console.log(
    '>> [OK] Zero multi-byte UTF-8 or non-ASCII characters found. Clean 7-bit ASCII certified.',
)
process.exit(0)
