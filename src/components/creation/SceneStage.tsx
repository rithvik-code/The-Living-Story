import { Suspense, lazy, useEffect, useRef, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import gsap from 'gsap'
import { uiStore } from '../../lib/creation/uiStore'
import { useQuality } from '../../lib/hooks/useQuality'
import { creationAudio } from '../../lib/audio/creationAudio'

const OpeningScene = lazy(() =>
  import('./scenes/OpeningScene').then((module) => ({ default: module.OpeningScene })),
)
const LightScene = lazy(() =>
  import('./scenes/LightScene').then((module) => ({ default: module.LightScene })),
)
const SkyScene = lazy(() =>
  import('./scenes/SkyScene').then((module) => ({ default: module.SkyScene })),
)
const LandScene = lazy(() =>
  import('./scenes/LandScene').then((module) => ({ default: module.LandScene })),
)
const CelestialScene = lazy(() =>
  import('./scenes/CelestialScene').then((module) => ({ default: module.CelestialScene })),
)
const LifeScene = lazy(() =>
  import('./scenes/LifeScene').then((module) => ({ default: module.LifeScene })),
)
const HumanityScene = lazy(() =>
  import('./scenes/HumanityScene').then((module) => ({ default: module.HumanityScene })),
)
const RestScene = lazy(() =>
  import('./scenes/RestScene').then((module) => ({ default: module.RestScene })),
)

const SCENES = [OpeningScene, LightScene, SkyScene, LandScene, CelestialScene, LifeScene, HumanityScene, RestScene]

/**
 * One canvas, one environment at a time. Switching a day unmounts the previous
 * scene and lazy-loads the next, so memory never holds seven worlds at once.
 */
export function SceneStage() {
  const { day, reading, paused } = useSyncExternalStore(uiStore.subscribe, uiStore.get, uiStore.get)
  const { quality, dpr } = useQuality()
  const veil = useRef<HTMLDivElement>(null)
  const Active = SCENES[Math.min(7, Math.max(0, day))] ?? OpeningScene

  useEffect(() => {
    creationAudio.setDay(day)
    if (!veil.current) return
    const tween = gsap.fromTo(
      veil.current,
      { opacity: 0.92 },
      { opacity: 0, duration: 1.25, ease: 'power2.out' },
    )
    return () => {
      tween.kill()
    }
  }, [day])

  return (
    <div className="creation-stage">
      <Canvas
        dpr={dpr}
        frameloop={reading || paused ? 'never' : 'always'}
        gl={{ antialias: quality !== 'spare', powerPreference: 'high-performance' }}
        camera={{ position: [0, 3, 40], fov: 50, near: 0.1, far: 900 }}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <Active key={day} />
        </Suspense>
        <AdaptiveDpr pixelated={false} />
      </Canvas>
      <div className="creation-stage__veil" ref={veil} aria-hidden="true" />
    </div>
  )
}
