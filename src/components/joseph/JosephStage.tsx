import { Suspense, lazy, useEffect, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { worldUI } from '../../lib/joseph/josephStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { worldAudio } from '../../lib/audio/worldAudio'
import { JOSEPH_CHAPTERS } from '../../data/joseph'

const WorldStory = lazy(() =>
  import('./scenes/WorldStory').then((module) => ({ default: module.WorldStory })),
)
const WorldExplore = lazy(() =>
  import('./scenes/WorldExplore').then((module) => ({ default: module.WorldExplore })),
)

/**
 * One canvas for Genesis 37–50. The story and exploration share the camera;
 * the environment changes with the chapter and is loaded on demand.
 */
export function JosephStage() {
  const { chapter, explore, reading, paused } = useSyncExternalStore(
    worldUI.subscribe,
    worldUI.get,
    worldUI.get,
  )
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const entry = JOSEPH_CHAPTERS[Math.min(JOSEPH_CHAPTERS.length - 1, Math.max(0, chapter))]
    worldAudio.setMood(entry.mood, entry.act)
    if (chapter === 0) worldAudio.cue('reveal')
    if (chapter === 1) worldAudio.cue('transition')
    if (chapter === 3) worldAudio.cue('select')
    if (chapter === 4) worldAudio.cue('reveal')
    if (chapter === 5) worldAudio.cue('covenant')
    if (chapter === 8) worldAudio.cue('thunder')
    if (chapter === 9) worldAudio.cue('judgement')
    if (chapter === 10) worldAudio.cue('rain')
    if (chapter === 11) worldAudio.cue('select')
    if (chapter === 15) worldAudio.cue('judgement')
    if (chapter === 16) worldAudio.cue('rain')
    if (chapter === 19) worldAudio.cue('reveal')
    if (chapter === 22) worldAudio.cue('covenant')
    if (chapter === 23) worldAudio.cue('build')
    if (chapter === 25) worldAudio.cue('select')
    if (chapter === 28) worldAudio.cue('confusion')
    if (chapter === 30) worldAudio.cue('reveal')
    if (chapter === 32) worldAudio.cue('dove')
    if (chapter === 34) worldAudio.cue('covenant')
    if (chapter === 35) worldAudio.cue('judgement')
    if (chapter === 36) worldAudio.cue('dove')
    if (chapter === 37) worldAudio.cue('transition')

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
    <div className="joseph-stage" data-mode={explore ? 'explore' : 'story'}>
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
      <div className="joseph-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}
