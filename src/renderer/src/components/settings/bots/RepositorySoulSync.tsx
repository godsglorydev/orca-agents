import { useState } from 'react'
import { toast } from 'sonner'
import { useConfirmationDialog } from '@/components/dismiss/confirmation/confirmation-dialog-context'
import { Button } from '@/components/ui/button'
import { useTranslate } from '@/i18n/use-translate'
import { getDiskBaselineSignature } from '../../../../../shared/file-write/disk-baseline-signature'
import { type BotHome, readBotHomeFile, writeBotHomeFile } from './bot-home-files'
import { type BotHomeFile, useBotHomeFile } from './use-bot-home-file'

const candidateFile = '.orca-repository-soul.json'

function repositoryContent(text: string | null, botId: string): string | null {
  if (!text) return null
  try {
    const candidate = JSON.parse(text)
    if (candidate?.id === botId && typeof candidate.content === 'string') {
      return candidate.content
    }
  } catch {
    return null
  }
  return null
}

export function RepositorySoulSync({
  botId,
  home,
  file
}: {
  botId: string
  home: BotHome
  file: BotHomeFile & { disk: string }
}): React.JSX.Element | null {
  const t = useTranslate()
  const confirm = useConfirmationDialog()
  const [busy, setBusy] = useState(false)
  const candidate = useBotHomeFile(home, candidateFile)
  const content = repositoryContent(candidate.disk, botId)
  if (!content || content === file.disk) return null

  const label = t('settings.bots.syncRepositorySoul', 'Sincronizar Soul')
  const sync = async (next: string): Promise<void> => {
    setBusy(true)
    try {
      const approved = await confirm({
        title: label,
        description: t(
          'settings.bots.syncRepositorySoulDescription',
          'Se guardará una copia del Soul actual y se aplicará esta versión del repositorio.'
        ),
        details: (
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words text-xs">
            {next}
          </pre>
        ),
        confirmLabel: label,
        initialFocus: 'cancel'
      })
      if (!approved) return
      if ((await readBotHomeFile(home, candidateFile)) !== candidate.disk) {
        await candidate.refresh()
        toast.error(t('settings.bots.repositoryChanged', 'El perfil ha cambiado. Revísalo de nuevo.'))
        return
      }
      const backup = 'SOUL.backup-' + crypto.randomUUID() + '.md'
      const result = await writeBotHomeFile(home, backup, file.disk, {
        expectedSignature: getDiskBaselineSignature(''),
        allowMissing: true,
        createMode: 0o600
      })
      if (!result.ok) throw new Error('Backup conflict')
      const status = await file.write(next, file.disk)
      if (status === 'saved') {
        toast.success(t('settings.bots.repositorySaved', 'Soul sincronizado'), { description: backup })
      } else if (status === 'changed-on-disk') {
        toast.error(t('settings.bots.repositoryChanged', 'El perfil ha cambiado. Revísalo de nuevo.'))
      }
    } catch {
      toast.error(t('settings.bots.repositorySaveFailed', 'No se pudo sincronizar el Soul.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      className="self-end"
      variant="outline"
      size="sm"
      disabled={busy}
      onClick={() => void sync(content)}
    >
      {label}
    </Button>
  )
}
