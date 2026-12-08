import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AudioEngine, type AudioCue } from './AudioEngine'
import { audioBridge } from './audioBridge'

interface AudioContextValue {
  /** Ambience is audible. */
  enabled: boolean
  /** A gesture has unlocked the audio context. */
  ready: boolean
  volume: number
  start: () => Promise<void>
  stop: () => void
  toggle: () => void
  setVolume: (value: number) => void
  play: (cue: AudioCue) => void
}

const AudioContext = createContext<AudioContextValue | null>(null)

/**
 * Audio is never started on load. The first sound comes from a deliberate
 * gesture (the sound control), which also satisfies browser autoplay rules.
 */
export function AudioProvider({ children }: { children: ReactNode }) {
  const engineRef = useRef<AudioEngine | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [ready, setReady] = useState(false)
  const [volume, setVolumeState] = useState(0.6)

  useEffect(() => {
    return () => {
      engineRef.current?.dispose()
      engineRef.current = null
    }
  }, [])

  const ensureEngine = useCallback(async () => {
    if (!engineRef.current) engineRef.current = new AudioEngine()
    const engine = engineRef.current
    engine.setVolume(volume)
    const ok = await engine.init()
    setReady(ok)
    return ok
  }, [volume])

  const start = useCallback(async () => {
    const ok = await ensureEngine()
    if (!ok) return
    engineRef.current?.startAmbience()
    setEnabled(true)
    engineRef.current?.play('transition')
  }, [ensureEngine])

  const stop = useCallback(() => {
    engineRef.current?.stopAmbience()
    setEnabled(false)
  }, [])

  const toggle = useCallback(() => {
    if (enabled) stop()
    else void start()
  }, [enabled, start, stop])

  const setVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value))
    setVolumeState(clamped)
    engineRef.current?.setVolume(clamped)
  }, [])

  const play = useCallback((cue: AudioCue) => {
    if (!enabled) return
    engineRef.current?.play(cue)
  }, [enabled])

  useEffect(() => {
    audioBridge.set({ play })
  }, [play])

  const value = useMemo<AudioContextValue>(
    () => ({ enabled, ready, volume, start, stop, toggle, setVolume, play }),
    [enabled, ready, volume, start, stop, toggle, setVolume, play],
  )

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
}

export function useAudio(): AudioContextValue {
  const context = useContext(AudioContext)
  if (!context) throw new Error('useAudio must be used inside <AudioProvider>')
  return context
}
