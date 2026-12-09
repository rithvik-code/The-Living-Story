import { Suspense, lazy, useEffect, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { worldUI } from '../../lib/jacob/jacobStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { worldAudio } from '../../lib/audio/worldAudio'
import { JACOB_CHAPTERS } from '../../data/jacob'

const WorldStory = lazy(() =>
  import('./scenes/WorldStory').then((module) => ({ default: module.WorldStory })),
)
const WorldExplore = lazy(() =>
  import('./scenes/WorldExplore').then((module) => ({ default: module.WorldExplore })),
)

/**
 * One canvas for Genesis 25–36. The story and exploration share the camera;
 * the environment changes with the chapter and is loaded on demand.
 */
export function JacobStage() {
  const { chapter, explore, reading, paused } = useSyncExternalStore(
    worldUI.subscribe,
    worldUI.get,
    worldUI.get,
  )
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const entry = JACOB_CHAPTERS[Math.min(JACOB_CHAPTERS.length - 1, Math.max(0, chapter))]
    worldAudio.setMood(entry.mood, entry.act)
    if (chapter === 0) worldAudio.cue('reveal')
    if (chapter === 3) worldAudio.cue('reveal')
    if (chapter === 6) worldAudio.cue('select')
    if (chapter === 9) worldAudio.cue('covenant')
    if (chapter === 10) worldAudio.cue('select')
    if (chapter === 11) worldAudio.cue('judgement')
    if (chapter === 13) worldAudio.cue('transition')
    if (chapter === 14) worldAudio.cue('reveal')
    if (chapter === 15) worldAudio.cue('covenant')
    if (chapter === 19) worldAudio.cue('build')
    if (chapter === 21) worldAudio.cue('covenant')
    if (chapter === 23) worldAudio.cue('thunder')
    if (chapter === 24) worldAudio.cue('covenant')
    if (chapter === 25) worldAudio.cue('dove')
    if (chapter === 29) worldAudio.cue('rain')
    if (chapter === 31) worldAudio.cue('covenant')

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
    <div className="jacob-stage" data-mode={explore ? 'explore' : 'story'}>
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
      <div className="jacob-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}
