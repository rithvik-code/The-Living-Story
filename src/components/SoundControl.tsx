import { useAudio } from '../lib/audio/AudioProvider'

interface SoundControlProps {
  compact?: boolean
}

/**
 * The only door to sound. Nothing plays until this is used.
 */
export function SoundControl({ compact = false }: SoundControlProps) {
  const { enabled, toggle, ready } = useAudio()

  return (
    <button
      type="button"
      className="sound"
      data-on={enabled}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute ambience and effects' : 'Enable ambience and effects'}
      title={ready && !enabled ? 'Sound is off' : undefined}
      data-cursor={enabled ? 'Mute sound' : 'Begin sound'}
    >
      <span className="sound__bars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      {compact ? null : <span>{enabled ? 'Sound on' : 'Sound off'}</span>}
    </button>
  )
}
