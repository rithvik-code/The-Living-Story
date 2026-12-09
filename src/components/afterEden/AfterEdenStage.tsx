import { Suspense, lazy, useEffect, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { worldUI } from '../../lib/afterEden/afterEdenStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { worldAudio } from '../../lib/audio/worldAudio'
import { AFTER_EDEN_CHAPTERS } from '../../data/afterEden'

const WorldStory = lazy(() =>
  import('./scenes/WorldStory').then((module) => ({ default: module.WorldStory })),
)
const WorldExplore = lazy(() =>
  import('./scenes/WorldExplore').then((module) => ({ default: module.WorldExplore })),
)

/**
 * One canvas for the world after Eden. The story and exploration share the
 * camera; the environment changes with the act and is loaded on demand.
 */
export function AfterEdenStage() {
  const { chapter, explore, reading, paused } = useSyncExternalStore(
    worldUI.subscribe,
    worldUI.get,
    worldUI.get,
  )
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const entry = AFTER_EDEN_CHAPTERS[Math.min(20, Math.max(0, chapter))]
    worldAudio.setMood(entry.mood, entry.act)
    if (chapter === 4) worldAudio.cue('judgement')
    if (chapter === 12) {
      worldAudio.cue('rain')
      worldAudio.cue('thunder')
    }
    if (chapter === 13) worldAudio.cue('dove')
    if (chapter === 15) worldAudio.cue('covenant')
    if (chapter === 17) worldAudio.cue('build')
    if (chapter === 18) worldAudio.cue('confusion')
    if (chapter === 20) worldAudio.cue('covenant')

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
    <div className="after-stage" data-mode={explore ? 'explore' : 'story'}>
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
      <div className="after-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}

