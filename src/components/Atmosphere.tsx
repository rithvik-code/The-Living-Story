/**
 * Film grain, vignette and a breathing haze. Pure CSS so the GPU keeps its
 * budget for the WebGL world.
 */
export function Atmosphere() {
  return (
    <>
      <div className="veil veil--vignette" aria-hidden="true" />
      <div className="veil veil--grain" aria-hidden="true" />
      <div className="veil veil--haze" aria-hidden="true" />
    </>
  )
}
