import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { creationAudio } from './creationAudio'

/** The controls need only this much of an engine. */
export interface AudioEngine {
  init: () => Promise<boolean>
  start: (day?: number) => void
  stop: () => void
  setMusicVolume: (value: number) => void
  setAmbientVolume: (value: number) => void
  setMuted: (muted: boolean) => void
}

interface CreationAudioValue {
  enabled: boolean
  music: number
  ambient: number
  muted: boolean
  start: () => Promise<void>
  stop: () => void
  toggle: () => void
  setMusic: (value: number) => void
  setAmbient: (value: number) => void
  setMuted: (value: boolean) => void
}

const Ctx = createContext<CreationAudioValue | null>(null)

/**
 * Two independent buses (music, environment) behind one mute. Sound only
 * begins after the visitor's gesture — the opening offers it explicitly.
 */
export function CreationAudioProvider({
  children,
  engine = creationAudio,
}: {
  children: ReactNode
  /** The engine to drive. The Creation uses the default; the garden passes its own. */
  engine?: AudioEngine
}) {
  const [enabled, setEnabled] = useState(false)
  const [music, setMusicState] = useState(0.5)
  const [ambient, setAmbientState] = useState(0.55)
  const [muted, setMutedState] = useState(false)

  useEffect(() => {
    return () => {
      engine.stop()
    }
  }, [engine])

  const start = useCallback(async () => {
    const ok = await engine.init()
    if (!ok) return
    engine.start(0)
    setEnabled(true)
  }, [engine])

  const stop = useCallback(() => {
    engine.stop()
    setEnabled(false)
  }, [engine])

  const toggle = useCallback(() => {
    if (enabled) stop()
    else void start()
  }, [enabled, start, stop])

  const setMusic = useCallback(
    (value: number) => {
      setMusicState(value)
      engine.setMusicVolume(value)
    },
    [engine],
  )

  const setAmbient = useCallback(
    (value: number) => {
      setAmbientState(value)
      engine.setAmbientVolume(value)
    },
    [engine],
  )

  const setMuted = useCallback(
    (value: boolean) => {
      setMutedState(value)
      engine.setMuted(value)
    },
    [engine],
  )

  const value = useMemo<CreationAudioValue>(
    () => ({ enabled, music, ambient, muted, start, stop, toggle, setMusic, setAmbient, setMuted }),
    [enabled, music, ambient, muted, start, stop, toggle, setMusic, setAmbient, setMuted],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useCreationAudio(): CreationAudioValue {
  const value = useContext(Ctx)
  if (!value) throw new Error('useCreationAudio must be used inside CreationAudioProvider')
  return value
}
