import { Suspense, lazy, useEffect, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { worldUI } from '../../lib/abraham/abrahamStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { worldAudio } from '../../lib/audio/worldAudio'
import { ABRAHAM_CHAPTERS } from '../../data/abraham'

const WorldStory = lazy(() =>
  import('./scenes/WorldStory').then((module) => ({ default: module.WorldStory })),
)
const WorldExplore = lazy(() =>
  import('./scenes/WorldExplore').then((module) => ({ default: module.WorldExplore })),
)

/**
 * One canvas for Genesis 12–25. The story and exploration share the camera;
 * the environment changes with the chapter and is loaded on demand.
 */
export function AbrahamStage() {
  const { chapter, explore, reading, paused } = useSyncExternalStore(
    worldUI.subscribe,
    worldUI.get,
    worldUI.get,
  )
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const entry = ABRAHAM_CHAPTERS[Math.min(ABRAHAM_CHAPTERS.length - 1, Math.max(0, chapter))]
    worldAudio.setMood(entry.mood, entry.act)
    if (chapter === 3) worldAudio.cue('reveal')
    if (chapter === 13) worldAudio.cue('covenant')
    if (chapter === 15) worldAudio.cue('dove')
    if (chapter === 16) worldAudio.cue('covenant')
    if (chapter === 17) worldAudio.cue('reveal')
    if (chapter === 24) worldAudio.cue('judgement')
    if (chapter === 25) worldAudio.cue('dove')
    if (chapter === 28) worldAudio.cue('covenant')
    if (chapter === 32) worldAudio.cue('covenant')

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
    <div className="abraham-stage" data-mode={explore ? 'explore' : 'story'}>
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
      <div className="abraham-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}
