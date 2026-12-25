import { randomUUID, createHash } from 'node:crypto'
import { lstat, readFile, readdir, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { starterSoul } from '../../../src/shared/bot-soul.ts'

const catalog = fileURLToPath(new URL('../../../docs/bots/', import.meta.url))
const candidateFile = '.orca-repository-soul.json'

async function optionalFile(path) {
  const stat = await lstat(path).catch((error) => {
    if (error.code !== 'ENOENT') throw error
  })
  if (!stat) return null
  if (!stat.isFile()) throw new Error('Expected a regular file')
  return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await readFile(path))
}

async function replace(path, text) {
  const temp = path + '.' + randomUUID()
  await writeFile(temp, text, { flag: 'wx', mode: 0o600 })
  await rename(temp, path)
}

function key(name) {
  return name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '')
}

async function loadCatalog() {
  const workflow = join(catalog, 'WORKFLOW.md')
  const version = createHash('sha256').update(await readFile(workflow)).digest('hex').slice(0, 12)
  const profiles = new Map()
  for (const entry of await readdir(catalog, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const source = await readFile(join(catalog, entry.name, 'SOUL.md'), 'utf8')
    const name = /^# ([^\r\n]+)/.exec(source)?.[1]
    if (!name || !key(name) || profiles.has(key(name)) || !source.includes('## How I work')) {
      throw new Error('Invalid or duplicate profile: ' + entry.name)
    }
    const instruction = 'Consulta ' + workflow + ' (versión ' + version + ') para el flujo compartido.'
    profiles.set(key(name), {
      slug: entry.name,
      source,
      content: source.trimEnd() + '\n\n## Equipo\n\n' + instruction + '\n'
    })
  }
  return profiles
}

async function sync(folder, profiles) {
  const metadata = await optionalFile(join(folder, 'bot.json'))
  if (!metadata) return
  const { id, name } = JSON.parse(metadata)
  if (typeof id !== 'string' || !id || typeof name !== 'string') return
  const candidatePath = join(folder, candidateFile)
  const priorText = await optionalFile(candidatePath)
  const prior = priorText ? JSON.parse(priorText) : null
  if (prior && prior.id !== id) throw new Error('Bot identity changed')
  const profile = prior
    ? [...profiles.values()].find((item) => item.slug === prior.slug)
    : profiles.get(key(name))
  if (!profile) {
    console.info('[souls] Sin perfil:', name)
    return
  }

  const path = join(folder, 'SOUL.md')
  const current = await optionalFile(path)
  const candidate = JSON.stringify({ id, slug: profile.slug, content: profile.content })
  const managed = prior
    ? current === prior.content
    : current === starterSoul(name) || current === profile.source || current === null
  let status = 'Actualizado'
  if (current === profile.content) {
    status = 'Al día'
  } else if (!managed) {
    status = 'Edición local conservada'
  } else {
    if (current !== null) {
      const backup = join(folder, 'SOUL.backup-' + randomUUID() + '.md')
      await writeFile(backup, current, { flag: 'wx', mode: 0o600 })
      if ((await optionalFile(path)) !== current) throw new Error('Concurrent edit')
      await replace(path, profile.content)
    } else {
      await writeFile(path, profile.content, { flag: 'wx', mode: 0o600 })
    }
  }
  if (priorText !== candidate) await replace(candidatePath, candidate)
  console.info('[souls]', status, profile.slug)
}

export async function syncSouls(root) {
  const profiles = await loadCatalog()
  const directory = await lstat(root).catch((error) => {
    if (error.code !== 'ENOENT') throw error
  })
  if (!directory) return
  if (!directory.isDirectory()) throw new Error('Invalid bots directory')
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    try {
      await sync(join(root, entry.name), profiles)
    } catch (error) {
      console.warn('[souls] Revisa', entry.name, error.syscall ?? 'sync', error.code ?? error.name)
    }
  }
}

if (import.meta.main) {
  await syncSouls(join(homedir(), '.orca', 'bots'))
}
