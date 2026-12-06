// Mock for cloudflare:workers during local Vite development
export const env =
    typeof process !== 'undefined' ? process.env : import.meta.env
