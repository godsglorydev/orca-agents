import { execFileSync } from 'node:child_process'
import { readFile, readdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

const solHigh = ['codex', 'gpt-6.2-sol', 'high']
const terraMedium = ['codex', 'gpt-6.1-terra', 'medium']
const sonnetHigh = ['claude', 'claude-sonnet-5-6', 'high']
const defaults = new Map([
  ['orquestador-general', solHigh],
  ['planificacion-especificacion', ['codex', 'gpt-6.1-terra', 'high']],
  ['pm-novaharvest', sonnetHigh],
  ['pm-godsglory', solHigh],
  ['pm-drakoni', solHigh],
  ['pm-metriax', sonnetHigh],
  ['development', sonnetHigh],
  ['ui-design', terraMedium],
  ['qa-testing', ['codex', 'gpt-6.2-sol', 'medium']],
  ['infra-devops', terraMedium],
  ['marketing-strategy', terraMedium],
  ['content-manager', terraMedium],
  ['analysis', sonnetHigh]
])

export async function planModels(root) {
  const bindings = new Map()
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const folder = join(root, entry.name)
    const text = await readFile(join(folder, '.orca-repository-soul.json'), 'utf8').catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
    if (!text) continue
    const { id, slug } = JSON.parse(text)
    if (!defaults.has(slug)) continue
    const bot = JSON.parse(await readFile(join(folder, 'bot.json'), 'utf8'))
    if (!id || id !== bot.id || bindings.has(slug)) {
      throw new Error('Vinculación ambigua o incorrecta para ' + slug)
    }
    bindings.set(slug, bot)
  }
  return Array.from(defaults, ([slug, [agent, model, effort]]) => ({
    slug, bot: bindings.get(slug), agent, model, effort
  }))
}

if (import.meta.main) {
  const args = process.argv.slice(2)
  if (args.length && (args.length !== 1 || args[0] !== '--apply')) {
    throw new Error('Uso: node bot-models.mjs [--apply]')
  }
  const plan = await planModels(join(homedir(), '.orca', 'bots'))
  for (const { slug, bot, agent, model, effort } of plan) {
    if (!bot) {
      console.warn('Sin vincular:', slug)
      process.exitCode = 1
      continue
    }
    console.log(bot.name, agent, model, effort)
    if (args[0] !== '--apply') continue
    try {
      execFileSync('/usr/local/bin/orca', [
        'bot', 'set', '--environment', 'local', '--bot', bot.id,
        '--agent', agent, '--model', model, '--effort', effort
      ], { stdio: 'inherit' })
    } catch {
      console.error('Revisa el catálogo de modelos y el acceso de', bot.name)
      process.exitCode = 1
    }
  }
}
