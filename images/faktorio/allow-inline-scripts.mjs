import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const [pagePath, configPath] = process.argv.slice(2)
const placeholder = 'INLINE_SCRIPT_HASHES'

const page = readFileSync(pagePath, 'utf8')
const inlineScripts = [...page.matchAll(/<script(?![^>]*(?:\ssrc=|ld\+json))[^>]*>(.*?)<\/script>/gs)]
if (inlineScripts.length === 0) {
  throw new Error(`no inline script in ${pagePath}`)
}

const config = readFileSync(configPath, 'utf8')
if (!config.includes(placeholder)) {
  throw new Error(`no ${placeholder} in ${configPath}`)
}

const hashes = inlineScripts.map(([, script]) => `'sha256-${createHash('sha256').update(script).digest('base64')}'`)
writeFileSync(configPath, config.replace(placeholder, hashes.join(' ')))
