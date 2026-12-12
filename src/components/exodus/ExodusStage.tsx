import { Suspense, lazy, useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { worldUI } from '../../lib/exodus/exodusStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { worldAudio } from '../../lib/audio/worldAudio'
import { EXODUS_CHAPTERS } from '../../data/exodus'

const WorldStory = lazy(() =>
  import('./scenes/WorldStory').then((module) => ({ default: module.WorldStory })),
)
const WorldExplore = lazy(() =>
  import('./scenes/WorldExplore').then((module) => ({ default: module.WorldExplore })),
)

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'),
    )
  } catch {
    return false
  }
}

/**
 * One canvas for Exodus 1–6. The story and exploration share the camera;
 * the environment changes with the chapter and is loaded on demand.
 */
export function ExodusStage() {
  const { chapter, explore, reading, paused } = useSyncExternalStore(
    worldUI.subscribe,
    worldUI.get,
    worldUI.get,
  )
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)
  const webgl = useMemo(detectWebGL, [])

  useEffect(() => {
    const entry = EXODUS_CHAPTERS[Math.min(EXODUS_CHAPTERS.length - 1, Math.max(0, chapter))]
    worldAudio.setMood(entry.mood, entry.act + 4)
    if (chapter === 0) worldAudio.cue('reveal')
    if (chapter === 1) worldAudio.cue('transition')
    if (chapter === 2) worldAudio.cue('judgement')
    if (chapter === 3) worldAudio.cue('build')
    if (chapter === 4) worldAudio.cue('select')
    if (chapter === 5) worldAudio.cue('covenant')
    if (chapter === 6) worldAudio.cue('rain')
    if (chapter === 8) worldAudio.cue('dove')
    if (chapter === 10) worldAudio.cue('transition')
    if (chapter === 12) worldAudio.cue('covenant')
    if (chapter === 14) worldAudio.cue('reveal')
    if (chapter === 15) worldAudio.cue('reveal')
    if (chapter === 16) worldAudio.cue('dove')
    if (chapter === 19) worldAudio.cue('covenant')
    if (chapter === 20) worldAudio.cue('covenant')
    if (chapter === 25) worldAudio.cue('dove')
    if (chapter === 27) worldAudio.cue('judgement')
    if (chapter === 28) worldAudio.cue('reveal')
    if (chapter === 29) worldAudio.cue('thunder')
    if (chapter === 30) worldAudio.cue('build')
    if (chapter === 32) worldAudio.cue('covenant')
    if (chapter === 34) worldAudio.cue('transition')

    if (!veil.current) return
    const tween = gsap.fromTo(
      veil.current,
      { opacity: 0.92 },
      { opacity: 0, duration: 1.4, ease: 'power2.out' },
    )
    return () => {
      tween.kill()
    }
  }, [chapter, explore])

  return (
    <div className="exodus-stage" data-mode={explore ? 'explore' : 'story'}>
      {webgl ? (
        <Canvas
          dpr={dpr}
          frameloop={reading || paused ? 'never' : 'always'}
          gl={{ antialias: quality !== 'spare', powerPreference: 'high-performance' }}
          camera={{ position: [0, 30, 108], fov: 56, near: 0.1, far: 1400 }}
          performance={{ min: 0.5 }}
        >
          <Suspense fallback={null}>
            {explore ? <WorldExplore key="explore" /> : <WorldStory key="story" />}
          </Suspense>
          <AdaptiveDpr pixelated={false} />
        </Canvas>
      ) : (
        <div className="exodus-stage__fallback" role="status">
          <p className="exodus-stage__fallback-title">This scene needs WebGL.</p>
          <p>
            The story is still here. The text, commentary and maps remain available without the
            3D world. Open Scripture or Catholic Understanding from the controls.
          </p>
        </div>
      )}
      <div className="exodus-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}
