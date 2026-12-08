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
export function CreationAudioProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false)
  const [music, setMusicState] = useState(0.5)
  const [ambient, setAmbientState] = useState(0.55)
  const [muted, setMutedState] = useState(false)

  useEffect(() => {
    return () => {
      creationAudio.stop()
    }
  }, [])

  const start = useCallback(async () => {
    const ok = await creationAudio.init()
    if (!ok) return
    creationAudio.start(0)
    setEnabled(true)
  }, [])

  const stop = useCallback(() => {
    creationAudio.stop()
    setEnabled(false)
  }, [])

  const toggle = useCallback(() => {
    if (enabled) stop()
    else void start()
  }, [enabled, start, stop])

  const setMusic = useCallback((value: number) => {
    setMusicState(value)
    creationAudio.setMusicVolume(value)
  }, [])

  const setAmbient = useCallback((value: number) => {
    setAmbientState(value)
    creationAudio.setAmbientVolume(value)
  }, [])

  const setMuted = useCallback((value: boolean) => {
    setMutedState(value)
    creationAudio.setMuted(value)
  }, [])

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
