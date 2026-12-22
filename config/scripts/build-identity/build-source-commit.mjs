import { execFileSync } from 'node:child_process'

// Pin official skill installs to the full build commit so installed and bundled skills agree on every channel.
export function resolveBuildSourceCommit() {
  const sourceCommit = process.env.ORCA_BUILD_SOURCE_COMMIT
  if (sourceCommit !== undefined) {
    if (!/^[0-9a-f]{40}$/.test(sourceCommit)) {
      throw new Error('ORCA_BUILD_SOURCE_COMMIT must be a full Git commit hash.')
    }
    return sourceCommit
  }
  let commit = ''
  try {
    commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  } catch (error) {
    throw new Error(
      `Could not read the source commit with \`git rev-parse HEAD\`: ${
        error instanceof Error ? error.message : String(error)
      }. Build from a Git checkout or set ORCA_BUILD_SOURCE_COMMIT to the full commit hash.`
    )
  }
  if (!/^[0-9a-f]{40}$/.test(commit)) {
    throw new Error(`\`git rev-parse HEAD\` returned "${commit}", not a full commit hash.`)
  }
  return commit
}
