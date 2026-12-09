import { Suspense, lazy, useEffect, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { edenUI } from '../../lib/eden/edenStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { gardenAudio } from '../../lib/audio/gardenAudio'

const GardenStory = lazy(() =>
  import('./scenes/GardenStory').then((module) => ({ default: module.GardenStory })),
)
const GardenExplore = lazy(() =>
  import('./scenes/GardenExplore').then((module) => ({ default: module.GardenExplore })),
)

/**
 * One canvas for the garden. Story mode and exploration mode share the same
 * world, so switching is a change of camera and controls, not a reload of a
 * second environment.
 */
export function EdenStage() {
  const { chapter, explore, reading, paused } = useSyncExternalStore(
    edenUI.subscribe,
    edenUI.get,
    edenUI.get,
  )
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gardenAudio.setMood(chapter)
    if (chapter === 5) gardenAudio.cue('serpent')
    if (chapter === 6) gardenAudio.cue('fall')
    if (chapter === 8) gardenAudio.cue('promise')
    if (!veil.current) return
    const tween = gsap.fromTo(
      veil.current,
      { opacity: 0.9 },
      { opacity: 0, duration: 1.3, ease: 'power2.out' },
    )
    return () => {
      tween.kill()
    }
  }, [chapter, explore])

  return (
    <div className="eden-stage" data-mode={explore ? 'explore' : 'story'}>
      <Canvas
        dpr={dpr}
        frameloop={reading || paused ? 'never' : 'always'}
        gl={{ antialias: quality !== 'spare', powerPreference: 'high-performance' }}
        camera={{ position: [0, 6, 34], fov: 50, near: 0.1, far: 700 }}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          {explore ? <GardenExplore key="explore" /> : <GardenStory key="story" />}
        </Suspense>
        <AdaptiveDpr pixelated={false} />
      </Canvas>
      <div className="eden-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}
